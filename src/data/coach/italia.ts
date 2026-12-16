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
    // A2–B1
    "Passato prossimo": {
      analogy:
        "Passato prossimo itu seperti struk belanja: ada nama tokonya, avere atau essere, lalu barang yang sudah dibeli, participio. Keduanya harus ada, satu tanpa yang lain tidak sah.",
      formula: "(S) + avere/essere + participio + O",
      steps: [
        "Pilih kata bantu: kebanyakan avere, kata kerja gerak dan perubahan pakai essere.",
        "Ubah ke participio: mangiare jadi mangiato, vedere jadi visto.",
        "Dengan essere, participio ikut subjek: Maria è andata, siamo andati.",
        "Jangan tulis hanno partito. Partire memakai essere: sono partiti.",
      ],
      parse: `Ho mangiato : P : avere + participio / una pizza : O => (Saya) : S : tidak diucapkan / makan : P / pizza : O
Siamo andati : P : essere, -i karena kami / a Firenze : K => (Kami) : S : tidak diucapkan / pergi : P / ke Firenze : K`,
    },
    "Imperfetto: kebiasaan dan latar cerita": {
      analogy:
        "Anggap cerita masa lalu sebagai panggung sandiwara. Imperfetto itu dekorasinya: langit cerah, laut tenang, kebiasaan tokohnya. Passato prossimo itu aktor yang tiba-tiba masuk dan mengubah cerita.",
      formula: "Mentre + imperfetto, + P + S",
      steps: [
        "Hapus -re lalu tambah -vo, -vi, -va: parlare jadi parlavo.",
        "Pakai untuk kebiasaan, keadaan, dan latar: da bambino giocavo.",
        "Kejadian yang menyela pakai passato prossimo: è arrivato Marco.",
        "Hafalkan yang tak beraturan: ero, eri, era, dan facevo.",
      ],
      parse: `Da bambino : K / giocavo : P : imperfetto, kebiasaan / a calcio : O / ogni giorno : K => Waktu kecil : K / (saya) : S : tidak diucapkan / bermain : P / sepak bola : O / setiap hari : K
Mentre guardavo la TV : K : anak kalimat latar, imperfetto / è arrivato : P : passato prossimo, menyela / Marco : S => Saat saya sedang menonton TV : K / Marco : S / datang : P`,
    },
    "Futuro semplice": {
      analogy:
        "Futuro Italia itu seperti paket yang sudah ditempeli label tanggal kirim. Kata kerjanya sendiri membawa 'akan' di ujungnya, -ò, -ai, -à, jadi tidak perlu kata tambahan.",
      formula: "akar + -ò / -ai / -à / -emo / -ete / -anno",
      steps: [
        "Hapus -e di akhir infinitif: partire jadi partir-.",
        "Kata kerja -are: ganti -ar- jadi -er-, telefonare jadi telefoner-.",
        "Tempel akhiran pelaku: partirò, telefonerò. Andare jadi andrò.",
        "Rencana dekat boleh pakai bentuk sekarang: stasera mangiamo a casa.",
      ],
      parse: `Domani : K / partirò : P : -ò = saya akan / per Roma : K => Besok : K / (saya) : S : tidak diucapkan / akan berangkat : P / ke Roma : K
L'anno prossimo : K / studierò : P : -ar- jadi -er- / l'italiano : O => Tahun depan : K / (saya) : S : tidak diucapkan / akan belajar : P / bahasa Italia : O`,
    },
    "Perbandingan: più … di": {
      analogy:
        "Memilih 'daripada' dalam bahasa Italia itu seperti memilih colokan: di untuk orang atau benda, che untuk dua kegiatan atau dua sifat. Roma dibandingkan dengan Firenze pakai di, berbicara dengan menulis pakai che.",
      formula: "S + è + più + sifat + di + K",
      steps: [
        "Lebih: più + sifat. Kurang: meno + sifat.",
        "Sebelum nama, benda, atau kata ganti, pakai di: più alto di me.",
        "Dua kata kerja atau dua sifat, pakai che: più facile parlare che scrivere.",
        "Jangan tulis più migliore, cukup migliore.",
      ],
      parse: `Roma : S / è più grande : P : più = lebih / di Firenze : K : di sebelum nama => Roma : S / lebih besar : P / daripada Firenze : K
È più facile : P / parlare : S / che scrivere : K : che karena dua kata kerja => Berbicara : S / lebih mudah : P / daripada menulis : K`,
    },
    // B2
    "Congiuntivo presente dan passato": {
      analogy:
        "Congiuntivo itu seperti pesan yang diawali 'menurut saya' di grup WhatsApp: isinya pendapat, harapan, atau perasaan, bukan fakta pasti. Begitu ada penso che, kata kerjanya pindah ke mode itu.",
      formula: "(S) + penso + che + congiuntivo",
      steps: [
        "Cari pemicunya: penso che, spero che, benché, affinché, prima che.",
        "Bersamaan atau nanti: congiuntivo presente, sia, abbia.",
        "Sudah terjadi: abbia atau sia + participio, che tu sia venuto.",
        "Subjeknya sama? Pakai di + infinitif: penso di avere ragione.",
      ],
      parse: `Penso : P / che sia una buona idea : O : anak kalimat sebagai objek, congiuntivo => (Saya) : S : tidak diucapkan / kira : P / itu ide yang bagus : O
Sono contento : P / che tu sia venuto : Pel : congiuntivo passato, sudah terjadi => (Saya) : S : tidak diucapkan / senang : P / kamu datang : Pel`,
    },
    "Periodo ipotetico tipe 2 dan 3": {
      analogy:
        "Tipe 2 itu seperti melamun di depan etalase: 'kalau saya punya uang, saya beli'. Tipe 3 seperti nonton ulang rekaman pertandingan yang sudah kalah: kamu cuma bisa bilang 'kalau tadi...'.",
      formula: "Se + congiuntivo imperfetto, + (S) + P + O",
      steps: [
        "Tidak nyata sekarang: se + avessi atau fossi, lalu condizionale: imparerei.",
        "Masa lalu yang tidak terjadi: se + avessi atau fossi + participio, lalu avrei + participio.",
        "Jangan pakai condizionale setelah se: se avessi, bukan se avrei.",
      ],
      parse: `Se avessi più tempo : K : anak kalimat pengandaian, tipe 2 / imparerei : P : condizionale / il giapponese : O => Kalau saya punya lebih banyak waktu : K / (saya) : S : tidak diucapkan / akan belajar : P / bahasa Jepang : O
Se fossimo partiti prima : K : tipe 3 / non avremmo perso : P / il treno : O => Kalau kita berangkat lebih awal : K / (kita) : S : tidak diucapkan / tidak akan ketinggalan : P / kereta : O`,
    },
    "Forma passiva dan si passivante": {
      analogy:
        "Kalimat pasif itu seperti kamera yang diputar ke arah barang, bukan ke orang yang bekerja. Il ponte è stato inaugurato menyorot jembatannya, sedangkan wali kotanya cuma muncul di belakang lewat da.",
      formula: "S + essere/venire + participio + da + K",
      steps: [
        "Pasang essere atau venire: è stato inaugurato, viene spedita.",
        "Samakan participio dengan subjek: la lettera viene spedita.",
        "Sehari-hari pakai si + kata kerja yang ikut bendanya: si vende una casa, si vendono case.",
        "Kala majemuk selalu essere: è stato inaugurato, bukan è venuto inaugurato.",
      ],
      parse: `Il ponte : S : yang dikenai / è stato inaugurato : P / dal sindaco : K : pelaku, da + il => Jembatan itu : S / diresmikan : P / oleh wali kota : K : pelaku
La lettera : S / viene spedita : P : venire, proses / domani : K => Surat itu : S / dikirim : P / besok : K`,
    },
    "Discorso indiretto": {
      analogy:
        "Discorso indiretto itu seperti menceritakan ulang isi telepon ke teman sekamar. Karena teleponnya sudah selesai, kalanya ikut mundur selangkah: 'aku capek' jadi 'dia bilang dia capek'.",
      formula: "(S) + ha detto + che + anak kalimat",
      steps: [
        "Pengantarnya lampau? Mundurkan kala anak kalimat.",
        "Presente jadi imperfetto: è stanca jadi era stanca.",
        "Futuro jadi condizionale passato, bukan presente: verremo jadi sarebbero venuti.",
        "Geser keterangan waktu: domani jadi il giorno dopo.",
      ],
      parse: `Ha detto : P / che era stanca : O : anak kalimat sebagai objek, presente jadi imperfetto => (Dia) : S : tidak diucapkan / bilang : P / bahwa dia lelah : O
Hanno detto : P / che sarebbero venuti : O : futuro jadi condizionale passato => (Mereka) : S : tidak diucapkan / bilang : P / bahwa mereka akan datang : O`,
    },
    // C1
    "Nominalizzazione dan gaya resmi": {
      analogy:
        "Seperti papan pengumuman di kantor kelurahan: bukan 'perpustakaan ditutup', tapi 'Penutupan perpustakaan'. Kata kerjanya dibungkus jadi kata benda supaya terdengar resmi dan ringkas.",
      formula: "benda turunan + di + benda + P + O",
      steps: [
        "Cari kata kerjanya: aumentare, attuare, chiudere.",
        "Ubah jadi kata benda: l'aumento, l'attuazione, la chiusura.",
        "Sambungkan dengan di yang dilebur artikel: l'aumento dei prezzi.",
        "Jangan menumpuk kata benda sampai kalimat jadi kabur.",
      ],
      parse: `L'aumento dei prezzi : S : aumentare jadi l'aumento / preoccupa : P / i consumatori : O => Kenaikan harga : S / meresahkan : P / konsumen : O
L'attuazione della riforma : S : attuare jadi l'attuazione / richiederà : P / tempo : O => Penerapan reformasi itu : S / akan memakan : P / waktu : O`,
    },
    "Gerundio dan participio passato assoluto": {
      analogy:
        "Gerundio itu seperti menyetir sambil mendengar podcast: dua kegiatan oleh orang yang sama. Participio assoluto seperti tanda centang: finito il lavoro, satu urusan beres, baru urusan berikutnya dimulai.",
      formula: "gerundio + O, + (S) + P + O",
      steps: [
        "Cara, sebab, atau waktu bersamaan: gerundio -ando atau -endo, studiando.",
        "Sudah selesai lebih dulu: participio tanpa kata bantu di awal, finito il lavoro.",
        "Participio ikut objek kalau transitif (finita la cena), ikut subjek kalau intransitif (arrivati a Roma).",
        "Subjek gerundio harus sama dengan subjek kalimat utama.",
      ],
      parse: `Studiando ogni giorno : K : gerundio, cara / ha superato : P / l'esame : O => Dengan belajar setiap hari : K / (dia) : S : tidak diucapkan / lulus : P / ujian : O
Finito il lavoro : K : participio assoluto, sudah selesai / siamo usciti : P => Setelah pekerjaan selesai : K / (kami) : S : tidak diucapkan / keluar : P`,
    },
    "Connettivi argomentativi": {
      analogy:
        "Anggap penghubung seperti sambungan antargerbong kereta: tanpa itu, kalimat-kalimatmu jalan sendiri-sendiri. Ada sambungan yang hanya cocok dengan congiuntivo, seperti sebbene dan purché.",
      formula: "Sebbene + congiuntivo, + (S) + P",
      steps: [
        "Sebbene dan purché: selalu congiuntivo.",
        "Dal momento che: indikatif, karena sebabnya fakta.",
        "Ciononostante dan in definitiva biasanya di awal kalimat.",
        "Jangan tulis sebbene è stanco. Yang benar sebbene sia stanco.",
      ],
      parse: `Puoi uscire : P / purché torni entro mezzanotte : K : anak kalimat syarat, congiuntivo => (Kamu) : S : tidak diucapkan / boleh keluar : P / asalkan pulang sebelum tengah malam : K
Dal momento che manca il budget : K : indikatif, sebabnya fakta / il progetto : S / è rinviato : P => Mengingat anggaran tidak ada : K / proyek itu : S / ditunda : P`,
    },
    "Frase scissa: è … che": {
      analogy:
        "Frase scissa itu seperti stabilo kuning di buku catatan: satu bagian kalimat ditarik ke depan dan diberi sorotan. Dalam bahasa Indonesia, kita cukup menempelkan -lah: di sinilah.",
      formula: "è + K + che + (S) + P",
      steps: [
        "Pilih unsur yang mau disorot: tempat, sebab, atau orang.",
        "Taruh di antara è dan che: è qui che ci siamo conosciuti.",
        "Yang disorot subjek? Boleh pakai a + infinitif: è stato il prezzo a sorprendermi.",
        "Samakan essere dengan kata gantinya: sono io che pago, bukan è io che pago.",
      ],
      parse: `È qui : K : disorot / che ci siamo conosciuti : P => Di sinilah : K / (kita) : S : tidak diucapkan / berkenalan : P
Sono io : S : disorot, sono ikut io / che pago : P => Sayalah : S / yang membayar : P`,
    },
    // C2
    "Passato remoto dan register sastra": {
      analogy:
        "Passato remoto itu seperti foto hitam putih di album kakek: kejadiannya terasa jauh dan sudah jadi sejarah. Passato prossimo seperti foto di galeri HP yang masih terasa dekat.",
      formula: "S + P + K",
      steps: [
        "Pakai untuk sejarah, biografi, dan cerita sastra: Dante nacque.",
        "Bentuk beraturan: parlò, credé, aprì.",
        "Hafalkan yang tak beraturan: fu, ebbe, nacque, disse.",
        "Kejadian yang masih terasa dekat tetap pakai passato prossimo.",
      ],
      parse: `Dante : S / nacque : P : passato remoto dari nascere / a Firenze : K / nel 1265 : K => Dante : S / lahir : P / di Firenze : K / pada tahun 1265 : K
Fu : P : passato remoto dari essere / un periodo difficile : Pel => Itu : S / (adalah) : P / masa yang sulit : Pel`,
    },
    "Lettera formale: rumus surat resmi": {
      analogy:
        "Surat resmi Italia itu seperti memakai batik ke kondangan: ada pakem yang harus diikuti. Gentile di awal, Distinti saluti di akhir, dan Lei berhuruf kapital di sepanjang surat.",
      formula: "Gentile Signora + con la presente + isi + Distinti saluti",
      steps: [
        "Ke instansi: Spettabile. Ke perorangan: Gentile Signora atau Gentile Signor Rossi.",
        "Buka isi dengan con la presente.",
        "Tutup dengan resto in attesa di un Suo cortese riscontro, lalu Distinti saluti.",
        "Pakai Lei, La, Le, Suo sampai akhir. Jangan dicampur dengan tu.",
      ],
      parse: `Con la presente : K : = dengan surat ini / La informiamo : P : La = Anda, sopan / che la riunione è rinviata : O : anak kalimat sebagai objek => Dengan surat ini : K / (kami) : S : tidak diucapkan / memberitahukan : P / bahwa rapat ditunda : O
Resto in attesa : P : = saya menantikan / di un Suo cortese riscontro : O : Suo kapital, sopan => (Saya) : S : tidak diucapkan / menantikan : P / tanggapan Anda : O`,
    },
    "Congiuntivo dalam nuansa tinggi": {
      analogy:
        "Qualora itu seperti payung lipat di tas kerja: dibawa untuk jaga-jaga, belum tentu dipakai. Karena kejadiannya belum pasti, kata kerjanya congiuntivo. Magari seperti melempar koin ke kolam sambil berharap.",
      formula: "Qualora + congiuntivo imperfetto, + P",
      steps: [
        "Seandainya, bernada resmi: qualora + congiuntivo imperfetto, qualora ci fossero.",
        "Sepengetahuan saya: che io sappia.",
        "Harapan yang sulit terwujud: magari + congiuntivo imperfetto, magari fosse vero.",
        "Jangan tulis qualora ci saranno. Qualora selalu memakai congiuntivo.",
      ],
      parse: `Qualora ci fossero problemi : K : anak kalimat pengandaian, congiuntivo / ci contatti : P : bentuk Lei, ci = kami => Seandainya ada masalah : K / (Anda) : S : tidak diucapkan / hubungi kami : P
Che io sappia : K : selalu congiuntivo / la riunione : S / è confermata : P => Sepengetahuan saya : K / rapatnya : S / tetap jadi : P`,
    },
    "Modi di dire": {
      analogy:
        "Modi di dire itu seperti ungkapan 'panjang tangan' dalam bahasa Indonesia: artinya bukan tangan yang panjang. Avere le mani bucate juga bukan tangan bolong sungguhan, tapi orang yang boros.",
      formula: "(S) + essere/avere + ungkapan tetap",
      steps: [
        "Hafalkan ungkapannya utuh: essere al verde, avere le mani bucate.",
        "Konjugasikan kata kerjanya saja: sono al verde, hai preso.",
        "In bocca al lupo dijawab crepi, bukan grazie.",
        "Jangan terjemahkan kata per kata.",
      ],
      parse: `Sono al verde : P : harfiah, ada di warna hijau / fino a fine mese : K => (Saya) : S : tidak diucapkan / tidak punya uang : P / sampai akhir bulan : K
Hai preso : P : harfiah, kamu mengambil / lucciole per lanterne : O : kunang-kunang dikira lentera => (Kamu) : S : tidak diucapkan / mengira : P / kunang-kunang sebagai lentera : O : artinya salah paham besar`,
    },
  },
};

export default data;
