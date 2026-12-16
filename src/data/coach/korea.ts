import type { CoachFile } from "./types";

/** Trik guru les bahasa Korea. */
const data: CoachFile = {
  intro: {
    "Kata kerja di akhir kalimat": {
      analogy:
        "Bayangkan kalimat Korea seperti antrean di kasir minimarket. Siapa pun yang antre duluan, kata kerja selalu kebagian giliran paling akhir.",
      formula: "S + 은/는 + O + 을/를 + P",
      steps: [
        "Tulis dulu kalimat Indonesianya: Saya makan nasi.",
        "Tandai bagiannya: saya (S), makan (P), nasi (O).",
        "Pindahkan P ke paling belakang: saya nasi makan.",
        "Tempel partikelnya: 저는 밥을 먹어요.",
      ],
      parse: `저는 ~ jeoneun : S : 는 penanda topik / 밥을 ~ babeul : O : 을 penanda objek / 먹어요 ~ meogeoyo : P => Saya : S / makan : P / nasi : O`,
    },
    "Partikel ikut bunyi kata sebelumnya": {
      analogy:
        "Partikel Korea itu seperti colokan dua model. Kata yang ujungnya konsonan pakai colokan 을, kata yang ujungnya vokal pakai colokan 를. Fungsinya sama, cuma bentuknya menyesuaikan.",
      formula: "kata + 을/를 + P",
      steps: [
        "Lihat huruf terakhir kata bendanya.",
        "Berakhir konsonan, seperti 밥? Pakai bentuk pertama: 을, 은, 이.",
        "Berakhir vokal, seperti 커피? Pakai bentuk kedua: 를, 는, 가.",
      ],
      parse: `밥을 ~ babeul : O : 밥 berakhir konsonan, jadi 을 / 먹어요 ~ meogeoyo : P => (Saya) : S : tidak diucapkan / makan : P / nasi : O
커피를 ~ keopireul : O : 커피 berakhir vokal, jadi 를 / 마셔요 ~ masyeoyo : P => (Saya) : S : tidak diucapkan / minum : P / kopi : O`,
    },
    "Kata kerja berubah karena waktu dan kesopanan": {
      analogy:
        "Anggap akhiran kata kerja Korea seperti tombol remote: -어요 untuk sekarang, -었어요 untuk sudah. Mau menyangkal, tinggal tempel 안 di depan. Siapa pun pelakunya, tombolnya sama.",
      formula: "(안) + akar + 어요 / 었어요",
      steps: [
        "Ambil akar kata kerjanya: 먹 (meok).",
        "Sekarang? Tambah 어요: 먹어요.",
        "Sudah terjadi? Tambah 었어요: 먹었어요.",
        "Tidak? Taruh 안 di depan: 안 먹어요.",
      ],
      parse: `저는 ~ jeoneun : S / 밥을 ~ babeul : O / 먹었어요 ~ meogeosseoyo : P : 었 = sudah => Saya : S / sudah makan : P / nasi : O
저는 ~ jeoneun : S / 밥을 ~ babeul : O / 안 먹어요 ~ an meogeoyo : P : 안 = tidak => Saya : S / tidak makan : P / nasi : O`,
    },
    "Akhiran sopan -요": {
      analogy:
        "Akhiran -요 itu seperti menambah 'kak' atau 'mas' waktu ngobrol dengan orang yang baru dikenal. Isinya sama, tapi jadi terdengar sopan.",
      formula: "kalimat akrab + 요",
      steps: [
        "Mulai dari bentuk akrab: 고마워 (makasih).",
        "Tempel 요 di ujungnya: 고마워요, aman untuk orang baru.",
        "Panggil orang dengan nama + 씨, misalnya 민수 씨.",
        "Untuk acara resmi, pakai bentuk -습니다 seperti 감사합니다.",
      ],
      parse: `저는 ~ jeoneun : S / 학생이에요 ~ haksaengieyo : P : -요 akhiran sopan => Saya : S / (adalah) pelajar : P
민수 씨는 ~ Minsu ssineun : S : 씨 sapaan sopan / 커피를 ~ keopireul : O / 마셔요 ~ masyeoyo : P => Minsu : S / minum : P / kopi : O`,
    },
  },
  topics: {
    "Kata kerja di akhir kalimat": {
      analogy:
        "Seperti pengumuman di stasiun: 'Kereta dari Bogor, di jalur dua, segera tiba.' Kabar intinya baru muncul di akhir. Kalimat Korea juga menyimpan kata kerjanya di ujung.",
      formula: "S + 은/는 + K + O + 을/를 + P",
      steps: [
        "Susun kalimat Indonesianya dulu.",
        "Kunci kata kerjanya di posisi paling akhir.",
        "Keterangan tempat (+ 에서) dan objek (+ 을/를) masuk di tengah.",
      ],
      parse: `저는 ~ jeoneun : S / 카페에서 ~ kapeeseo : K : 에서 tempat kegiatan / 커피를 ~ keopireul : O / 마셔요 ~ masyeoyo : P => Saya : S / minum : P / kopi : O / di kafe : K`,
    },
    "Partikel subjek, topik, dan objek": {
      analogy:
        "Bayangkan partikel seperti rompi warna di lomba tujuh belasan: 은/는 rompi topik, 이/가 rompi subjek, 을/를 rompi objek. Dari rompinya, tugas tiap pemain langsung kelihatan.",
      formula: "S + 은/는 + O + 을/를 + P",
      steps: [
        "Yang dibicarakan? Beri 은/는.",
        "Menjawab 'siapa'? Pakai 이/가.",
        "Yang dikenai perbuatan? Beri 을/를.",
        "Kata sifat seperti 좋아요 tidak punya objek, jadi pakai 이/가: 날씨가 좋아요.",
      ],
      parse: `저는 ~ jeoneun : S : 는 penanda topik / 커피를 ~ keopireul : O : 를 penanda objek / 마셔요 ~ masyeoyo : P => Saya : S / minum : P / kopi : O
날씨가 ~ nalssiga : S : 가 penanda subjek / 좋아요 ~ joayo : P : kata sifat => Cuacanya : S / bagus : P`,
    },
    "Akhiran -요 untuk sopan sehari-hari": {
      analogy:
        "Pikirkan tiga baju: kaus rumah untuk teman dekat (고마워), kemeja santai untuk orang baru (고마워요), dan jas untuk acara resmi (감사합니다). Di jalur ini, kita pakai kemeja santai.",
      formula: "akar + 아/어 + 요",
      steps: [
        "Ambil bentuk kamusnya: 맛있다.",
        "Buang -다, lalu ubah ke bentuk -어: 맛있어.",
        "Tempel 요: 맛있어요. Jangan 맛있다요.",
      ],
      parse: `이 김치는 ~ i gimchineun : S / 맛있어요 ~ masisseoyo : P : -요 akhiran sopan => Kimchi ini : S / enak : P`,
    },
    "Dua sistem angka": {
      analogy:
        "Anggap kamu punya dua dompet angka. Dompet Sino-Korea (일, 이, 삼) untuk uang, tanggal, dan menit. Dompet asli (하나, 둘, 셋) untuk menghitung benda, umur, dan jam.",
      formula: "benda + angka asli + penggolong",
      steps: [
        "Uang, tanggal, atau menit? Pakai 일, 이, 삼.",
        "Benda, umur, atau jam? Pakai 하나, 둘, 셋.",
        "Di depan penggolong, 하나, 둘, 셋, 넷 jadi 한, 두, 세, 네.",
      ],
      parse: `사과 두 개를 ~ sagwa du gaereul : O : 두 angka asli / 샀어요 ~ sasseoyo : P => (Saya) : S : tidak diucapkan / membeli : P / dua buah apel : O
커피는 ~ keopineun : S / 삼천 원이에요 ~ samcheon wonieyo : P : 삼천 angka Sino-Korea => Kopinya : S / tiga ribu won : P`,
    },
    "Adalah dan bukan: 이에요/예요, 아니에요": {
      analogy:
        "Seperti memilih tutup botol yang pas: kata berakhir konsonan ditutup 이에요, kata berakhir vokal ditutup 예요. Mau bilang 'bukan', ganti tutupnya dengan 아니에요.",
      formula: "S + 은/는 + benda + 이에요/예요",
      steps: [
        "Lihat huruf terakhir kata bendanya.",
        "Konsonan, seperti 사람? Tutup dengan 이에요. Vokal, seperti 의사? Tutup dengan 예요.",
        "Bukan? Benda + 이/가 + 아니에요.",
      ],
      parse: `제 언니는 ~ je eonnineun : S / 의사예요 ~ uisayeyo : P : 의사 berakhir vokal, jadi 예요 => Kakak perempuan saya : S / (adalah) dokter : P
저는 ~ jeoneun : S / 일본 사람이 아니에요 ~ ilbon sarami anieyo : P : 아니에요 = bukan => Saya : S / bukan orang Jepang : P`,
    },
    "Penggolong: 개, 명, 마리, 잔": {
      analogy:
        "Sama seperti kita bilang 'dua ekor kucing', bahasa Korea juga pakai penggolong. Bedanya, urutannya seperti daftar belanja: barangnya dulu, baru jumlah dan satuannya.",
      formula: "benda + angka + penggolong",
      steps: [
        "Sebut bendanya dulu: 고양이.",
        "Ubah angka asli ke bentuk pendek: 둘 jadi 두.",
        "Tutup dengan penggolongnya: 개 benda, 명 orang, 마리 hewan, 잔 gelas.",
      ],
      parse: `고양이 두 마리가 ~ goyangi du mariga : S : 마리 untuk hewan / 있어요 ~ isseoyo : P => Ada : P / dua ekor kucing : S
물 한 잔 ~ mul han jan : O : 잔 untuk gelas / 주세요 ~ juseyo : P => Tolong minta : P / air satu gelas : O`,
    },
    "Meminta: 주세요 dan -아/어 주세요": {
      analogy:
        "Anggap 주세요 seperti tombol 'pesan' di aplikasi pesan antar makanan. Pilih barangnya, lalu tekan 주세요. Untuk minta orang berbuat sesuatu, kata kerjanya diubah ke bentuk -아/어 dulu.",
      formula: "kata kerja-아/어 + 주세요",
      steps: [
        "Minta barang? Benda + 주세요: 물 주세요.",
        "Minta orang berbuat sesuatu? Ubah kata kerjanya ke -아/어: 기다리다 jadi 기다려.",
        "Lalu tempel 주세요: 기다려 주세요.",
      ],
      parse: `물 ~ mul : O / 주세요 ~ juseyo : P => Tolong minta : P / air : O
여기서 ~ yeogiseo : K / 기다려 주세요 ~ gidaryeo juseyo : P : 기다리다 jadi 기다려 => Tolong tunggu : P / di sini : K`,
    },
    "Partikel 에 dan 에서": {
      analogy:
        "Bayangkan 에 sebagai papan tujuan di bus: ke mana, ada di mana, dan jam berapa. Sementara 에서 seperti panggung, tempat sebuah kegiatan berlangsung.",
      formula: "tempat + 에서 + O + 을/를 + P",
      steps: [
        "Pergi, datang, atau berada? Pakai 에.",
        "Ada kegiatan di tempat itu, seperti belajar atau makan? Pakai 에서.",
        "Waktu seperti 세 시 atau 주말 juga pakai 에.",
      ],
      parse: `저는 ~ jeoneun : S / 주말에 ~ jumare : K : 에 untuk waktu / 공원에 ~ gongwone : K : 에 untuk tujuan / 가요 ~ gayo : P => Akhir pekan : K / saya : S / pergi : P / ke taman : K
카페에서 ~ kapeeseo : K : 에서 tempat kegiatan / 친구를 ~ chingureul : O / 만나요 ~ mannayo : P => (Saya) : S : tidak diucapkan / bertemu : P / teman : O / di kafe : K`,
    },
    "Kata tunjuk: 이, 그, 저": {
      analogy:
        "Pakai tanganmu sebagai patokan: 이 untuk barang di dekatmu, 그 untuk barang di dekat lawan bicara, dan 저 untuk barang yang jauh di seberang sana.",
      formula: "이/그/저 + benda",
      steps: [
        "Ukur jaraknya: dekat kamu 이, dekat dia 그, jauh dari keduanya 저.",
        "Taruh kata tunjuk di depan benda: 이 옷 (baju ini).",
        "Tanpa nama benda? Pakai 이거, 그거, 저거.",
      ],
      parse: `그 신발은 ~ geu sinbareun : S : 그 = itu, dekat lawan bicara / 너무 비싸요 ~ neomu bissayo : P => Sepatu itu : S / terlalu mahal : P
저 가방 ~ jeo gabang : O : 저 = itu, jauh / 좀 보여 주세요 ~ jom boyeo juseyo : P => Tolong perlihatkan : P / tas yang di sana itu : O`,
    },
    "Bentuk sekarang: -아요, -어요, -해요": {
      analogy:
        "Ini seperti memilih sandal sesuai ukuran kaki. Vokal terakhir ㅏ atau ㅗ pakai -아요, vokal lain pakai -어요, dan semua kata kerja 하다 langsung jadi 해요.",
      formula: "akar + 아요/어요",
      steps: [
        "Buang -다 dari bentuk kamus: 가다 jadi 가.",
        "Vokal terakhir ㅏ atau ㅗ? Tambah 아요. Lainnya? Tambah 어요.",
        "Kata kerja 하다? Langsung jadi 해요: 운동하다 jadi 운동해요.",
      ],
      parse: `형은 ~ hyeongeun : S / 은행에서 ~ eunhaengeseo : K / 일해요 ~ ilhaeyo : P : 일하다 jadi 일해요 => Kakak laki-laki saya : S / bekerja : P / di bank : K
저는 ~ jeoneun : S / 매일 아침 ~ maeil achim : K / 운동해요 ~ undonghaeyo : P => Saya : S / berolahraga : P / setiap pagi : K`,
    },
    "Kalimat negatif: 안, -지 않아요, dan 못": {
      analogy:
        "Bedakan 안 dan 못 seperti lampu kamar. 안 itu kamu sendiri yang mematikan saklarnya, sedangkan 못 itu lampunya mati karena listrik padam.",
      formula: "안/못 + P",
      steps: [
        "Tidak? Taruh 안 tepat sebelum kata kerja: 안 가요.",
        "Atau tambah -지 않아요 ke akarnya: 가지 않아요.",
        "Tidak bisa karena keadaan? Pakai 못: 못 자요.",
        "Kata benda + 하다? Sisipkan di tengah: 운동 안 해요.",
      ],
      parse: `오늘은 ~ oneureun : K / 머리가 ~ meoriga : S / 안 아파요 ~ an apayo : P : 안 = tidak => Hari ini : K / kepala saya : S / tidak sakit : P
요즘 ~ yojeum : K / 술을 ~ sureul : O / 마시지 않아요 ~ masiji anayo : P : -지 않아요 = tidak => Belakangan ini : K / (saya) : S : tidak diucapkan / tidak minum : P / alkohol : O`,
    },
    "Ingin dan suka: -고 싶어요, 좋아해요": {
      analogy:
        "Anggap partikelnya seperti pasangan sepatu: 좋아해요 selalu dipasangkan dengan 을/를, 좋아요 dengan 이/가. Kalau pasangannya tertukar, jalannya jadi pincang.",
      formula: "S + 은/는 + O + 을/를 + 좋아해요",
      steps: [
        "Suka sesuatu? Benda + 을/를 + 좋아해요.",
        "Atau pakai benda + 이/가 + 좋아요.",
        "Ingin melakukan sesuatu? Akar kata kerja + 고 싶어요: 가고 싶어요.",
      ],
      parse: `저는 ~ jeoneun : S / 축구를 ~ chukgureul : O : 를 berpasangan dengan 좋아해요 / 좋아해요 ~ joahaeyo : P => Saya : S / suka : P / sepak bola : O
주말에 ~ jumare : K / 등산하고 싶어요 ~ deungsanhago sipeoyo : P : -고 싶어요 = ingin => Akhir pekan : K / (saya) : S : tidak diucapkan / ingin mendaki gunung : P`,
    },
    // A2–B1
    "Bentuk lampau -았/었어요": {
      analogy:
        "Anggap 았/었 seperti stempel 'LUNAS' di nota. Begitu ditempel di tengah kata kerja, kejadiannya resmi sudah lewat. Pilih stempel 았 atau 었 sesuai vokal terakhirnya.",
      formula: "akar + 았어요 / 었어요 / 했어요",
      steps: [
        "Buang -다: 만나다 jadi 만나.",
        "Vokal terakhir ㅏ atau ㅗ? Tambah 았어요. Lainnya? 었어요. 하다 jadi 했어요.",
        "Leburkan vokalnya: 만나 + 았 jadi 만났어요, 마시 + 었 jadi 마셨어요.",
        "Hati-hati dengan 찍다: vokalnya ㅣ, jadi 찍었어요.",
      ],
      parse: `어제 ~ eoje : K / 영화를 ~ yeonghwareul : O / 봤어요 ~ bwasseoyo : P : 보 + 았 jadi 봤 => Kemarin : K / (saya) : S : tidak diucapkan / menonton : P / film : O
숙제를 ~ sukjereul : O / 했어요 ~ haesseoyo : P : 하다 jadi 했어요 => (Saya) : S : tidak diucapkan / mengerjakan : P / PR : O`,
    },
    "Pernah: -(으)ㄴ 적이 있다": {
      analogy:
        "적 itu seperti album foto pengalaman. Kalau fotonya ada (있어요), berarti kamu pernah. Kalau albumnya kosong (없어요), berarti belum pernah.",
      formula: "akar + (으)ㄴ 적이 + 있어요 / 없어요",
      steps: [
        "Akar berakhir vokal? Tambah ㄴ: 탄 적. Berakhir konsonan? Tambah 은: 읽은 적.",
        "Tambah 적이 있어요 untuk 'pernah'.",
        "Belum pernah? Ganti jadi 적이 없어요, bukan 적이 안 있어요.",
        "Pernah mencoba? Gabung dengan -아/어 보다: 가 본 적이 있어요.",
      ],
      parse: `한국에 ~ hanguge : K / 가 본 적이 있어요 ~ ga bon jeogi isseoyo : P : -ㄴ 적이 있다 = pernah => (Saya) : S : tidak diucapkan / pernah pergi : P / ke Korea : K
김치를 ~ gimchireul : O / 먹어 본 적이 없어요 ~ meogeo bon jeogi eopseoyo : P : 없어요 = belum pernah => (Saya) : S : tidak diucapkan / belum pernah makan : P / kimchi : O`,
    },
    "Masa depan -(으)ㄹ 거예요": {
      analogy:
        "Anggap ㄹ 거예요 seperti panah di kalender yang menunjuk ke hari yang belum datang. Bisa untuk rencanamu sendiri, bisa juga untuk menebak cuaca besok.",
      formula: "K + akar + (으)ㄹ 거예요",
      steps: [
        "Akar berakhir vokal? Tambah ㄹ 거예요: 가다 jadi 갈 거예요.",
        "Akar berakhir konsonan? Tambah 을 거예요: 먹다 jadi 먹을 거예요.",
        "Berjanji ke lawan bicara? Pakai -(으)ㄹ게요: 도와줄게요.",
        "Jangan tulis 배우을 거예요. Setelah vokal cukup ㄹ: 배울 거예요.",
      ],
      parse: `내일 ~ naeil : K / 부산에 ~ Busane : K / 갈 거예요 ~ gal geoyeyo : P : 가 + ㄹ 거예요 => Besok : K / (saya) : S : tidak diucapkan / akan pergi : P / ke Busan : K
주말에 ~ jumare : K / 책을 ~ chaegeul : O / 읽을 거예요 ~ ilgeul geoyeyo : P : konsonan, jadi 을 => Akhir pekan : K / (saya) : S : tidak diucapkan / akan membaca : P / buku : O`,
    },
    "Perbandingan: 보다 dan 제일": {
      analogy:
        "Bayangkan 보다 sebagai tiang pengukur tinggi badan di UKS. Yang ditempeli 보다 adalah tiang patokannya, sedangkan yang dibicarakan diukur terhadap tiang itu.",
      formula: "S + 이/가 + B + 보다 + (더) + P",
      steps: [
        "Tandai yang dibicarakan dengan 이/가.",
        "Tempel 보다 pada pembandingnya: 버스보다.",
        "Tambah 더 kalau mau menegaskan, lalu tutup dengan kata sifat.",
        "Mau bilang 'paling'? Pakai 제일 atau 가장 di depan kata sifat.",
      ],
      parse: `기차가 ~ gichaga : S / 버스보다 ~ beoseuboda : K : 보다 = daripada / 빨라요 ~ ppallayo : P => Kereta : S / lebih cepat : P / daripada bus : K
김치찌개를 ~ gimchi jjigaereul : O / 제일 좋아해요 ~ jeil joahaeyo : P : 제일 = paling => (Saya) : S : tidak diucapkan / paling suka : P / kimchi jjigae : O`,
    },
    // B2
    "Kalimat tidak langsung: -다고 하다, -냐고 하다": {
      analogy:
        "Seperti meneruskan pesan di grup WhatsApp keluarga: 'Kata Ibu, tidur lebih awal.' Ujung kalimat aslinya diganti label: 다고 untuk kabar, 냐고 untuk pertanyaan, 라고 untuk perintah.",
      formula: "S + 이/가 + isi ucapan + 다고/냐고/라고 + P",
      steps: [
        "Kabar? Kata sifat + 다고, kata kerja + ㄴ/는다고, kata benda + (이)라고.",
        "Pertanyaan pakai 냐고, ajakan 자고, perintah (으)라고.",
        "Tutup dengan 했어요, atau singkat jadi -대요 dalam obrolan.",
        "Kata kerja masa kini wajib ㄴ/는다고: 먹는다고, bukan 먹다고.",
      ],
      parse: `친구가 ~ chinguga : S / 내일 바쁘다고 ~ naeil bappeudago : O : anak kalimat sebagai objek / 했어요 ~ haesseoyo : P => Teman saya : S / bilang : P / besok dia sibuk : O
엄마가 ~ eommaga : S / 일찍 자라고 ~ iljjik jarago : O : 라고 = perintah / 하셨어요 ~ hasyeosseoyo : P => Ibu : S / menyuruh : P / (saya) tidur lebih awal : O`,
    },
    "Pasif: -이/히/리/기- dan -아/어지다": {
      analogy:
        "Pasif Korea itu seperti kunci rumah: tiap kata kerja punya kuncinya sendiri, entah 이, 히, 리, atau 기. Kalau kata kerjanya tidak punya kunci khusus, pakai kunci umum 아/어지다.",
      formula: "S + 이/가 + Pel + 에게/에 + P",
      steps: [
        "Yang kena tindakan jadi subjek dengan 이/가.",
        "Pelaku orang diberi 에게, pelaku benda diberi 에.",
        "Hafalkan sisipan pasifnya per kata: 잡다 jadi 잡히다, 열다 jadi 열리다.",
        "Cukup satu penanda pasif. 열려지다 menumpuk dua.",
      ],
      parse: `도둑이 ~ dodugi : S / 경찰에게 ~ gyeongchalege : Pel : pelaku orang / 잡혔어요 ~ japyeosseoyo : P : 잡다 jadi 잡히다 => Pencuri itu : S / ditangkap : P / (oleh) polisi : Pel
창문이 ~ changmuni : S / 바람에 ~ barame : Pel : pelaku benda, pakai 에 / 열렸어요 ~ yeollyeosseoyo : P => Jendela : S / terbuka : P / oleh angin : Pel`,
    },
    "Pengandaian masa lalu: -았/었더라면": {
      analogy:
        "Bayangkan kamu ketinggalan kereta lalu melihat jam: 'seandainya tadi berangkat lebih awal…'. Waktunya sudah lewat, jadi kedua bagian kalimatnya sama-sama pakai 았/었.",
      formula: "akar + 았/었더라면 + akar + 았/었을 거예요",
      steps: [
        "Membayangkan masa lalu yang tidak terjadi? Pakai 았/었더라면.",
        "Bagian kedua juga masa lalu: 았/었을 거예요 atau 았/었을 텐데요.",
        "Mau bilang 'andai saja'? Tutup dengan 좋았을 텐데요.",
        "Jangan pakai bentuk kini di bagian kedua, seperti 안 놓쳐요.",
      ],
      parse: `일찍 출발했더라면 ~ iljjik chulbalhaetdeoramyeon : K : anak kalimat pengandaian / 기차를 ~ gichareul : O / 놓치지 않았을 거예요 ~ nochiji anasseul geoyeyo : P : 았을 = hasil yang tidak terjadi => Kalau berangkat lebih awal : K / (saya) : S : tidak diucapkan / tidak akan ketinggalan : P / kereta : O`,
    },
    "Perbandingan: -(으)ㄴ/는 반면(에)": {
      analogy:
        "반면 itu seperti dua sisi uang koin: satu sisi kelebihan, sisi lain kekurangan. Pola ini pas untuk menimbang pro dan kontra, misalnya rumah dekat stasiun tapi harganya mahal.",
      formula: "S + 은/는 + P + (으)ㄴ 반면 + S + 은/는 + P",
      steps: [
        "Ada dua sisi yang berlawanan? Sambung dengan 반면(에).",
        "Kata sifat pakai -(으)ㄴ: 편리한 반면. Kata kerja masa kini pakai -는: 잘하는 반면.",
        "Jangan tulis 편리하는 반면, karena 편리하다 kata sifat.",
      ],
      parse: `형은 ~ hyeongeun : S / 활발한 반면 ~ hwalbalhan banmyeon : P : -ㄴ 반면 = sementara / 동생은 ~ dongsaengeun : S / 조용해요 ~ joyonghaeyo : P => Kakaknya : S / lincah : P / sementara adiknya : S / pendiam : P
교통이 편리한 반면에 ~ gyotongi pyeollihan banmyeone : K : anak kalimat pertentangan / 집값이 ~ jipgapsi : S / 비싸요 ~ bissayo : P => Meski transportasinya mudah : K / harga rumahnya : S / mahal : P`,
    },
    // C1
    "Gaya tulis -(ㄴ/는)다": {
      analogy:
        "Bayangkan beda chat dan berita koran. Di chat kamu pakai -요, tapi koran dan esai memakai seragam -다: kata kerja jadi -ㄴ다 atau -는다, kata benda jadi 이다.",
      formula: "S + 이/가 + O + 을/를 + akar + ㄴ/는다",
      steps: [
        "Untuk esai, koran, atau TOPIK nomor 53 dan 54, buang -요 dan -습니다.",
        "Kata kerja masa kini: vokal + ㄴ다 (선호한다), konsonan + 는다 (읽는다).",
        "Kata sifat cukup bentuk kamus (크다), kata benda + 이다.",
        "Jangan tulis kata kerja dalam bentuk kamus: 선호한다, bukan 선호하다.",
      ],
      parse: `많은 사람들이 ~ maneun saramdeuri : S / 재택근무를 ~ jaetaekgeunmureul : O / 선호한다 ~ seonhohanda : P : -ㄴ다 gaya tulis => Banyak orang : S / lebih menyukai : P / kerja dari rumah : O
저출산 문제는 ~ jeochulsan munjeneun : S / 사회 전체의 과제이다 ~ sahoe jeonchaeui gwajeida : P : 이다 untuk kata benda => Masalah rendahnya angka kelahiran : S / adalah tantangan seluruh masyarakat : P`,
    },
    "-(으)ㅁ에도 불구하고 dan -기는 하지만": {
      analogy:
        "Seperti bilang 'meskipun hujan deras, konsernya tetap penuh'. 음에도 불구하고 mengakui halangannya dulu, lalu menunjukkan hasil yang tetap terjadi. Bedanya, kata kerjanya dibungkus jadi kata benda dulu dengan -음.",
      formula: "akar + (으)ㅁ에도 불구하고 + S + 이/가 + P",
      steps: [
        "Bungkus kata kerjanya jadi kata benda: 왔다 jadi 왔음.",
        "Tempel 에도 불구하고: 왔음에도 불구하고. Bentuk 왔에도 tidak ada.",
        "Kata benda langsung disambung: 노력에도 불구하고.",
        "Mau bilang 'memang …, tapi'? Pakai -기는 하지만: 비싸기는 하지만.",
      ],
      parse: `비가 왔음에도 불구하고 ~ biga wasseumedo bulguhago : K : anak kalimat konsesi / 많은 사람이 ~ maneun sarami : S / 모였다 ~ moyeotda : P => Meskipun hujan : K / banyak orang : S / berkumpul : P
비싸기는 하지만 ~ bissagineun hajiman : K : -기는 하지만 = memang …, tapi / 품질이 ~ pumjiri : S / 좋다 ~ jota : P => Memang mahal, tetapi : K / kualitasnya : S / bagus : P`,
    },
    "Merujuk sumber: -에 따르면, -에 의하면": {
      analogy:
        "Seperti bilang 'kata pengumuman sekolah' sebelum menyebar kabar. -에 따르면 menunjukkan sumbernya, dan penutup -다고 한다 jadi tanda bahwa itu kabar dari sumber, bukan pendapatmu.",
      formula: "K + 에 따르면 + S + 이/가 + P + 다고 한다",
      steps: [
        "Sebut sumbernya dulu: 조사에 따르면, 보도에 의하면.",
        "Tulis isi kabarnya.",
        "Tutup dengan -다고 한다, atau -는 것으로 나타났다 untuk hasil penelitian.",
        "Jangan tertukar dengan -에 따라, yang berarti 'sesuai' atau 'tergantung'.",
      ],
      parse: `보도에 의하면 ~ bodoe uihamyeon : K : sumber / 회담이 ~ hoedami : S / 연기되었다 ~ yeongidoeeotda : P => Menurut laporan : K / perundingan itu : S / ditunda : P
조사에 따르면 ~ josae ttareumyeon : K : sumber / 청년층의 독서량이 ~ cheongnyeoncheungui dokseoryangi : S / 줄었다고 한다 ~ jureotdago handa : P : -다고 한다 = katanya => Menurut survei : K / jumlah bacaan anak muda : S / menurun : P`,
    },
    "-기 마련이다 dan -(으)ㄹ 수밖에 없다": {
      analogy:
        "기 마련이다 itu seperti bilang 'namanya juga es batu, pasti mencair'. Itu hukum alam. Sementara 수밖에 없다 seperti jalan buntu: mau tidak mau, cuma ada satu pilihan.",
      formula: "akar + 기 마련이다 / (으)ㄹ 수밖에 없다",
      steps: [
        "Kebenaran umum yang wajar terjadi? Akar + 기 마련이다.",
        "Jangan pakai untuk satu kejadian tertentu, seperti hujan besok.",
        "Tidak ada pilihan lain? Akar + (으)ㄹ 수밖에 없다: 바꿀 수밖에 없었다.",
      ],
      parse: `처음에는 ~ cheoeumeneun : K / 누구나 ~ nuguna : S / 실수하기 마련이다 ~ silsuhagi maryeonida : P : wajar terjadi => Di awal : K / siapa pun : S / wajar berbuat salah : P
계획을 ~ gyehoegeul : O / 바꿀 수밖에 없었다 ~ bakkul subakke eopseotda : P : tidak ada pilihan lain => (Kami) : S : tidak diucapkan / terpaksa mengubah : P / rencananya : O`,
    },
    // C2
    "Bahasa surat resmi: -하오니, -하시기 바랍니다": {
      analogy:
        "Bayangkan pengumuman resmi dari kantor kelurahan: bahasanya santun dan baku. -하시기 바랍니다 setara 'dimohon', jauh lebih halus daripada perintah biasa.",
      formula: "O + 을/를 + akar + (으)시기 바랍니다",
      steps: [
        "Beri alasan dulu dengan -(사)오니: 취소되었사오니.",
        "Sampaikan permohonan dengan -(으)시기 바랍니다.",
        "Mau terdengar lebih memohon? Pakai -아/어 주시기 바랍니다.",
        "Jangan campur dengan akhiran -요 dalam satu surat.",
      ],
      parse: `자세한 내용은 ~ jasehan naeyongeun : K : 은 penanda topik / 첨부 파일을 ~ cheombu paireul : O / 참고하시기 바랍니다 ~ chamgohasigi baramnida : P : dimohon => Untuk rinciannya : K / mohon lihat : P / berkas terlampir : O
문의 사항이 있으시면 ~ munui sahangi isseusimyeon : K : anak kalimat syarat / 연락 주시기 바랍니다 ~ yeollak jusigi baramnida : P => Bila ada pertanyaan : K / mohon hubungi kami : P`,
    },
    "Ungkapan halus: -(으)ㄹ 듯하다, -지 않을까 싶다": {
      analogy:
        "Seperti memberi saran ke teman dengan 'gimana kalau…' daripada 'kamu harus…'. Isinya sama, tapi lawan bicara tidak merasa digurui.",
      formula: "S + 이/가 + P + 지 않을까 싶다",
      steps: [
        "Menebak keadaan? Pakai -(으)ㄹ 듯하다: 올 듯하다.",
        "Menyampaikan dugaan sendiri? Pakai -지 않을까 싶다.",
        "Mengusulkan? Pakai -는 게 어떨까 싶다.",
        "Walau ada 않, -지 않을까 bukan penyangkalan. Maknanya 'mungkin memang begitu'.",
      ],
      parse: `곧 ~ got : K / 비가 ~ biga : S / 올 듯하다 ~ ol deutada : P : 듯하다 = sepertinya => Sebentar lagi : K / hujan : S / sepertinya akan turun : P
제도 자체에 ~ jedo jachee : K / 문제가 ~ munjega : S / 있지 않을까 싶다 ~ itji aneulkka sipda : P : dugaan halus => Jangan-jangan ada : P / masalah : S / pada sistem itu sendiri : K`,
    },
    "Kosakata Sino-Korea untuk register tinggi": {
      analogy:
        "Seperti beda 'cari tahu' dan 'menyelidiki', atau 'diundur' dan 'ditunda'. Kata asli Korea itu kaus santai, kata Sino-Korea itu jas untuk berita dan laporan.",
      formula: "O + 을/를 + kata Sino-Korea + 하다",
      steps: [
        "Obrolan sehari-hari? Pakai kata asli: 알아보다, 바꾸다.",
        "Laporan atau berita? Pakai kata Sino-Korea: 조사하다, 변경하다.",
        "Bentuk pasifnya ganti 하다 dengan 되다: 연기되었습니다.",
      ],
      parse: `원인을 ~ woinneul : O / 알아봐야 해요 ~ arabwaya haeyo : P : kata asli, santai => (Kita) : S : tidak diucapkan / harus mencari tahu : P / penyebabnya : O
회의가 ~ hoeuiga : S / 다음 주로 ~ daeum juro : K / 연기되었습니다 ~ yeongidoeeotseumnida : P : Sino-Korea, resmi => Rapat : S / ditunda : P / ke minggu depan : K`,
    },
    "Sajaseong-eo (사자성어) dan peribahasa": {
      analogy:
        "사자성어 itu seperti peribahasa 'sekali mendayung, dua tiga pulau terlampaui': empat suku kata yang menyimpan satu cerita utuh. Sekali disebut, pendengar langsung paham maksudnya.",
      formula: "S + 은/는 + 사자성어 + 이다",
      steps: [
        "Hafalkan maknanya, karena tidak bisa ditebak dari bunyinya.",
        "Pakai dengan 이다 atau -(이)라고: 유비무환이라고.",
        "Simpan untuk tulisan, pidato, atau berita, bukan obrolan santai.",
      ],
      parse: `자전거 출퇴근은 ~ jajeongeo chultoegeuneun : S / 일석이조이다 ~ ilseogijoida : P : harfiah 'satu batu dua burung' => Bersepeda ke kantor : S / (adalah) sekali mendayung, dua tiga pulau terlampaui : P
유비무환이라고 ~ yubimuhwanirago : K : 이라고 = seperti kata pepatah / 보험에 ~ boheome : K / 가입해 두었다 ~ gaiphae dueotda : P => Sedia payung sebelum hujan : K / (saya) : S : tidak diucapkan / sudah ikut : P / asuransi : K`,
    },
  },
};

export default data;
