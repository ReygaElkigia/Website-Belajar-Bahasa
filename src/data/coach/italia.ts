import type { CoachFile } from "./types";

/** Trik guru les bahasa Italia. */
const data: CoachFile = {
  intro: {
    "Kata benda maskulin dan feminin": {
      analogy:
        "Anggap akhiran -o dan -a seperti warna tutup botol: biru untuk il, merah untuk la. Kalau botolnya banyak, warna tutupnya ikut ganti: -o jadi -i, -a jadi -e.",
      formula: "il/la + benda",
      steps: [
        "Lihat akhirannya: -o biasanya il, -a biasanya la.",
        "Jamak? Ganti vokal akhirnya: libro jadi libri, casa jadi case.",
        "Artikelnya ikut jamak: il jadi i, la jadi le.",
      ],
      parse: `La casa : S : -a, feminin / è grande : P => Rumah itu : S / besar : P
I libri : S : il libro jadi i libri / sono : P / sul tavolo : K => Buku-buku itu : S / ada : P / di atas meja : K`,
    },
    "Subjek sering dihilangkan": {
      analogy:
        "Seperti tanda tangan di surat izin: dari coretannya saja guru tahu siapa yang menulis. Akhiran -o pada parlo sudah jadi tanda tangan 'saya', jadi io tidak perlu disebut.",
      formula: "(S) + P + O",
      steps: [
        "Pilih akhiran pelaku: parlo (saya), parli (kamu).",
        "Pelakunya sudah jelas, jadi io dan tu boleh dibuang.",
        "Untuk bertanya, cukup naikkan nada: Parli inglese?",
      ],
      parse: `Parlo : P : -o = saya / italiano : O => (Saya) : S : tidak diucapkan / berbicara : P / bahasa Italia : O
Parli : P : -i = kamu / inglese? : O => (Kamu) : S : tidak diucapkan / berbicara : P / bahasa Inggris? : O`,
    },
    "Kata sifat ikut kata bendanya": {
      analogy:
        "Kata sifat Italia itu seperti anak kembar yang selalu pakai baju kembaran. Kalau bendanya feminin, sifatnya ikut berakhiran -a. Kalau bendanya jamak, sifatnya ikut jamak.",
      formula: "benda + sifat",
      steps: [
        "Taruh kata sifat di belakang benda, sama seperti bahasa Indonesia.",
        "Samakan akhirannya: casa bianca, libro nuovo.",
        "Bendanya jamak? Sifatnya ikut: case bianche.",
      ],
      parse: `Ho : P : avere = punya / una casa bianca : O : casa feminin, jadi bianca => (Saya) : S : tidak diucapkan / punya : P / rumah putih : O
La pizza : S / è buona : P : buona ikut pizza => Pizzanya : S / enak : P`,
    },
    "Lei dan tu": {
      analogy:
        "Lei itu seperti memanggil 'Bapak' atau 'Ibu' ke orang yang baru kamu temui. Uniknya, kata kerjanya pakai bentuk 'dia', seolah kamu bicara sopan dari kejauhan.",
      formula: "Lei + kata kerja bentuk dia",
      steps: [
        "Belum akrab atau lebih tua? Pakai Lei.",
        "Kata kerjanya pakai bentuk dia: come sta?",
        "Ke teman, pakai tu: come stai?",
      ],
      parse: `Lei : S / parla : P : bentuk dia / italiano? : O => Anda : S / berbicara : P / bahasa Italia? : O
Tu : S / parli : P : bentuk tu / italiano? : O => Kamu : S / berbicara : P / bahasa Italia? : O`,
    },
  },
  topics: {
    "Dua gender dari akhiran": {
      analogy:
        "Anggap akhiran kata benda Italia seperti huruf di plat nomor yang menandai asal kota. Dari -o atau -a kamu biasanya bisa menebak il atau la, tapi yang berakhiran -e harus dihafal.",
      formula: "il/la + benda + sifat",
      steps: [
        "-o biasanya il atau un: il libro, un libro.",
        "-a biasanya la atau una: la casa, una casa.",
        "Berakhiran -e? Hafalkan bersama artikelnya: il pane, la notte.",
        "Kata sifat ikut gender: la pizza è buona.",
      ],
      parse: `Il pane : S : -e, maskulin, dihafal / è fresco : P => Rotinya : S / segar : P
La notte : S : -e, feminin, dihafal / è fredda : P => Malamnya : S / dingin : P`,
    },
    "Jamak dengan mengganti vokal akhir": {
      analogy:
        "Bayangkan vokal akhir kata Italia seperti lampu yang ganti warna. Satu buku menyala -o, banyak buku menyala -i. Tidak ada huruf -s yang ditambahkan.",
      formula: "akar + -i / -e",
      steps: [
        "Maskulin -o jadi -i: libro, libri.",
        "Feminin -a jadi -e: casa, case.",
        "Setelah angka tetap jamak: tre banane.",
        "Kata sifat ikut berubah: le ragazze italiane.",
      ],
      parse: `Compro : P / tre banane : O : banana jadi banane => (Saya) : S : tidak diucapkan / membeli : P / tiga pisang : O
Le ragazze italiane : S : -a jadi -e / cantano : P => Gadis-gadis Italia itu : S / bernyanyi : P`,
    },
    "Konjugasi dan subjek yang dihilangkan": {
      analogy:
        "Kata kerja Italia seperti gembok angka: badannya sama, tapi angka terakhirnya diputar sesuai pelaku. Dengar parlo, parli, atau parla, dan kamu langsung tahu siapa pelakunya.",
      formula: "akar + -o / -i / -a / -iamo / -ate / -ano",
      steps: [
        "Lepas akhiran infinitif: parlare jadi parl-, leggere jadi legg-.",
        "Tempel akhiran pelaku: -o saya, -i kamu, -a atau -e dia.",
        "Buang io atau tu kalau tidak perlu ditegaskan.",
        "Jangan pakai bentuk dasar: io leggo, bukan io leggere.",
      ],
      parse: `Leggo : P : -o = saya / un libro : O / ogni sera : K => (Saya) : S : tidak diucapkan / membaca : P / buku : O / setiap malam : K
Parliamo : P : -iamo = kami / italiano : O => (Kami) : S : tidak diucapkan / berbicara : P / bahasa Italia : O`,
    },
    "Tu dan Lei": {
      analogy:
        "Mirip pindah dari 'kamu' ke 'Bapak' waktu chat dengan atasan. Isi pesannya sama, cuma sapaannya lebih hormat. Ingat, kalau pakai Lei, kata kerjanya ikut bentuk dia.",
      formula: "Lei + kata kerja bentuk dia",
      steps: [
        "Tentukan dulu: akrab atau formal?",
        "Akrab: tu dengan akhiran -i, come stai?",
        "Formal: Lei dengan bentuk dia, come sta?",
      ],
      parse: `Dove : K : = di mana / abita : P : bentuk Lei sama dengan dia / Lei? : S => Anda : S / tinggal : P / di mana? : K
Dove : K / abiti? : P : bentuk tu => (Kamu) : S : tidak diucapkan / tinggal : P / di mana? : K`,
    },
    "Ungkapan dengan avere: ho … anni": {
      analogy:
        "Anggap umur seperti saldo tabungan: kamu 'punya' dua puluh tahun. Makanya orang Italia memakai avere, bukan essere, untuk umur, lapar, dan haus.",
      formula: "S + avere + O",
      steps: [
        "Ubah avere sesuai pelaku: ho, hai, ha, abbiamo.",
        "Untuk umur, tambahkan angka + anni: ho vent'anni.",
        "Lapar, haus, dingin: ho fame, ho sete, ho freddo.",
      ],
      parse: `Ho : P : avere = punya / ventidue anni : O => (Saya) : S : tidak diucapkan / punya : P : harfiah, artinya berumur / dua puluh dua tahun : O
Abbiamo : P / fame e sete : O => (Kami) : S : tidak diucapkan / punya : P : harfiah, artinya merasa / lapar dan haus : O`,
    },
    "Kata ganti milik: mio, mia, miei, mie": {
      analogy:
        "Kata milik Italia itu seperti sandal yang harus pas dengan kakinya. Bentuknya ikut benda yang dimiliki, bukan pemiliknya: la mia casa, walaupun pemiliknya laki-laki.",
      formula: "il/la + mio/mia + benda",
      steps: [
        "Lihat bendanya: maskulin mio, feminin mia, jamak miei atau mie.",
        "Pakai artikel di depannya: il mio libro, la mia casa.",
        "Keluarga tunggal tanpa artikel: mia madre. Jamak tetap pakai: i miei genitori.",
      ],
      parse: `Mia madre : S : keluarga tunggal, tanpa la / è : P / insegnante : Pel => Ibu saya : S / (adalah) : P / guru : Pel
I miei fratelli : S : jamak, pakai i / abitano : P / a Milano : K => Saudara-saudara laki-laki saya : S / tinggal : P / di Milano : K`,
    },
    "Meminta dengan sopan: vorrei, posso avere": {
      analogy:
        "Vorrei itu seperti bilang 'saya mau pesan' sambil tersenyum, sedangkan voglio seperti 'saya mau' sambil mengetuk meja. Di kafe, pilih yang tersenyum.",
      formula: "vorrei + O",
      steps: [
        "Mulai dengan vorrei atau posso avere.",
        "Langsung sebut barangnya: vorrei un cappuccino.",
        "Tutup dengan per favore.",
      ],
      parse: `Vorrei : P : bentuk sopan dari volere / un cappuccino : O => (Saya) : S : tidak diucapkan / mau : P / satu cappuccino : O
Posso avere : P / il menù? : O => (Saya) : S : tidak diucapkan / boleh minta : P / menunya? : O`,
    },
    "Menyebut jam: è l'una, sono le tre": {
      analogy:
        "Seperti antrean di loket: jam satu berdiri sendirian, jadi è l'una. Jam dua dan seterusnya datang rombongan, jadi pakai sono le due, sono le tre.",
      formula: "P + alle + jam",
      steps: [
        "Jam satu: è l'una. Jam lain: sono le + angka.",
        "Untuk 'pada pukul', pakai alle, tapi all'una.",
        "Tambah menit dengan e, kurangi dengan meno.",
      ],
      parse: `Il treno : S / parte : P / all'una : K : a + l'una => Keretanya : S / berangkat : P / pukul satu : K
Ci vediamo : P : = kita bertemu / alle sette : K : a + le => (Kita) : S : tidak diucapkan / bertemu : P / pukul tujuh : K`,
    },
    "Preposisi + artikel: al, nella, sul": {
      analogy:
        "Bayangkan preposisi dan artikel seperti dua keping lego yang ditekan jadi satu: su + il jadi sul, in + la jadi nella. Hasilnya satu kata pendek.",
      formula: "preposisi + artikel + tempat",
      steps: [
        "Pilih preposisinya: a (ke), in (di dalam), su (di atas).",
        "Gabungkan dengan artikel: a + la jadi alla, su + il jadi sul.",
        "Nama kota tanpa artikel: a Roma.",
      ],
      parse: `Le chiavi : S / sono : P / sul tavolo : K : su + il => Kuncinya : S / ada : P / di atas meja : K
Vado : P / alla stazione : K : a + la => (Saya) : S : tidak diucapkan / pergi : P / ke stasiun : K`,
    },
    "Questo, quello, dan quanto costa": {
      analogy:
        "Questo untuk barang yang bisa kamu sentuh, quello untuk barang yang harus kamu tunjuk dari jauh. Keduanya ganti baju mengikuti barangnya: questa borsa, quei pantaloni.",
      formula: "questo/quello + benda",
      steps: [
        "Dekat: questo. Jauh: quello.",
        "Sesuaikan dengan bendanya: questa maglietta, questi libri.",
        "Harga satu barang: costa. Banyak barang: costano.",
      ],
      parse: `Questa maglietta : S : questa untuk feminin / costa : P : satu barang / dieci euro : K => Kaus ini : S / berharga : P / sepuluh euro : K
Prendo : P / quel cappello : O : quel = itu, jauh => (Saya) : S : tidak diucapkan / ambil : P / topi itu : O`,
    },
    "Kata kerja refleksif: mi alzo, ti lavi": {
      analogy:
        "Kata kerja refleksif itu seperti memotong rambut sendiri di depan cermin: pelaku dan sasarannya orang yang sama. Mi, ti, dan si adalah bayangan di cermin itu.",
      formula: "mi/ti/si + P",
      steps: [
        "Kenali infinitifnya: alzarsi, chiamarsi, svegliarsi.",
        "Pilih kata ganti sesuai pelaku: mi, ti, si, ci, vi, si.",
        "Akhiran kata kerjanya juga ikut: mi alzo, ci alziamo.",
      ],
      parse: `Mi sveglio : P : mi untuk saya / alle sette : K => (Saya) : S : tidak diucapkan / bangun : P / pukul tujuh : K
Marco : S / si alza : P : si untuk dia / alle sei : K => Marco : S / bangun : P / pukul enam : K`,
    },
    "Mi piace dan mi piacciono": {
      analogy:
        "Coba balik sudut pandangnya: bukan kamu yang menyukai, tapi bendanya yang menyenangkanmu. Makanya piace atau piacciono ikut jumlah benda yang disukai.",
      formula: "mi + piace/piacciono + S",
      steps: [
        "Cari yang disukai, itulah subjeknya.",
        "Satu benda atau infinitif: piace. Banyak benda: piacciono.",
        "Orang yang menyukai ditaruh di depan: mi, ti, gli, le.",
        "Terjemahkan dengan santai: saya suka membaca.",
      ],
      parse: `Mi : O : = bagi saya / piace : P / leggere : S : infinitif pakai piace => Membaca : S / menyenangkan : P / saya : O
Ti : O / piacciono : P : jamak / gli sport? : S => Olahraga : S / menyenangkan : P / kamu? : O`,
    },
  },
};

export default data;
