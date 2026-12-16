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
      parse: `저는 ~ jeoneun : S : 는 penanda topik / 밥을 ~ bab-eul : O : 을 penanda objek / 먹어요 ~ meogeoyo : P => Saya : S / makan : P / nasi : O`,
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
      parse: `밥을 ~ bab-eul : O : 밥 berakhir konsonan, jadi 을 / 먹어요 ~ meogeoyo : P => (Saya) : S : tidak diucapkan / makan : P / nasi : O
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
      parse: `저는 ~ jeoneun : S / 밥을 ~ bab-eul : O / 먹었어요 ~ meogeosseoyo : P : 었 = sudah => Saya : S / sudah makan : P / nasi : O
저는 ~ jeoneun : S / 밥을 ~ bab-eul : O / 안 먹어요 ~ an meogeoyo : P : 안 = tidak => Saya : S / tidak makan : P / nasi : O`,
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
      parse: `저는 ~ jeoneun : S / 학생이에요 ~ haksaeng-ieyo : P : -요 akhiran sopan => Saya : S / (adalah) pelajar : P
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
  },
};

export default data;
