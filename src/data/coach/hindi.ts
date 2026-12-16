import type { CoachFile } from "./types";

/** Trik guru les bahasa hindi. */
const data: CoachFile = {
  intro: {
    "Kata kerja di akhir kalimat": {
      analogy:
        "Bayangkan kalimat Hindi seperti antrean di kasir: subjek paling depan, objek di tengah, dan kata kerja selalu bayar paling akhir.",
      formula: "S + O + P",
      steps: [
        "Tulis dulu kalimat Indonesianya: Saya minum teh.",
        "Tandai bagiannya: saya (S), minum (P), teh (O).",
        "Pindahkan P ke paling belakang: saya teh minum.",
        "Tutup dengan हूँ untuk मैं: मैं चाय पीता हूँ।",
      ],
      parse: `मैं ~ maiṃ : S / चाय ~ chāy : O / पीता हूँ ~ pītā hūṃ : P : हूँ penutup untuk मैं => Saya : S / minum : P / teh : O`,
    },
    "Kata depan ditaruh di belakang": {
      analogy:
        "Anggap में dan पर seperti ekor yang mengikuti kata benda. Kita bilang 'di rumah', bahasa Hindi bilang 'rumah di'.",
      formula: "benda + में / पर / से",
      steps: [
        "Cari kata depannya dulu: di, di atas, atau dari.",
        "Taruh kata bendanya di depan: घर, मेज़.",
        "Tempel kata depannya di belakang: घर में, मेज़ पर.",
      ],
      parse: `किताब ~ kitāb : S / मेज़ पर ~ mez par : K : पर = di atas / है ~ hai : P => Buku : S / ada : P / di atas meja : K
मैं ~ maiṃ : S / घर में ~ ghar meṃ : K : में = di dalam / चाय ~ chāy : O / पीता हूँ ~ pītā hūṃ : P => Saya : S / minum : P / teh : O / di rumah : K`,
    },
    "Kata kerja ikut jenis kelamin pelaku": {
      analogy:
        "Seperti seragam sekolah putra dan putri: modelnya sama, cuma ujungnya beda. Pelaku laki-laki pakai -ā (पीता), perempuan pakai -ī (पीती).",
      formula: "S + O + पीता / पीती + हूँ",
      steps: [
        "Tentukan siapa pelakunya, laki-laki atau perempuan.",
        "Laki-laki: ujung kata kerjanya -ā, seperti पीता.",
        "Perempuan: ujungnya -ī, seperti पीती. Dengan मैं, yang dilihat adalah dirimu sendiri.",
      ],
      parse: `राम ~ Rām : S / चाय ~ chāy : O / पीता है ~ pītā hai : P : -ā untuk laki-laki => Ram : S / minum : P / teh : O
मैं ~ maiṃ : S : pembicara perempuan / चाय ~ chāy : O / पीती हूँ ~ pītī hūṃ : P : -ī untuk perempuan => Saya : S / minum : P / teh : O`,
    },
    'Tiga tingkat "kamu"': {
      analogy:
        "Mirip memilih 'Anda', 'kamu', atau 'kau' dalam bahasa Indonesia. आप untuk guru dan orang tua, तुम untuk teman, तू untuk yang akrab sekali.",
      formula: "आप + P + हैं",
      steps: [
        "Lihat lawan bicaramu: lebih tua atau belum kenal? Pakai आप.",
        "Teman sebaya? Boleh तुम.",
        "Pasangkan kata bantunya: आप हैं, तुम हो.",
      ],
      parse: `आप ~ āp : S : hormat / कैसे हैं ~ kaise haiṃ : P : हैं untuk आप => Bagaimana kabar : P / Anda? : S
तुम ~ tum : S : akrab / कैसे हो ~ kaise ho : P : हो untuk तुम => Bagaimana kabar : P / kamu? : S`,
    },
  },
  topics: {
    "Kata kerja di akhir kalimat": {
      analogy:
        "Kalimat Hindi itu seperti nasi bungkus yang diikat karet di ujungnya. Kata kerja dan kata bantunya jadi ikatan, selalu paling belakang.",
      formula: "S + O + P",
      steps: [
        "Susun S dan O dulu: मैं चावल (saya nasi).",
        "Taruh kata kerja di akhir: खाता.",
        "Tutup dengan kata bantu yang cocok: मैं हूँ, वह है, हम हैं.",
      ],
      parse: `मैं ~ maiṃ : S / चावल ~ chāval : O / खाता हूँ ~ khātā hūṃ : P : kata kerja paling akhir => Saya : S / makan : P / nasi : O`,
    },
    "Postposisi, bukan preposisi": {
      analogy:
        "Coba baca 'di rumah' dari belakang: 'rumah di'. Begitulah postposisi Hindi, kata depannya pindah jadi kata belakang.",
      formula: "benda + में / पर / से / तक",
      steps: [
        "Pilih postposisinya: में di dalam, पर di atas, से dari, तक sampai.",
        "Sebut kata bendanya dulu.",
        "Tempel postposisinya di belakang: भारत से, dari India.",
      ],
      parse: `वह ~ vah : S / भारत से ~ Bhārat se : K : से = dari / है ~ hai : P => Dia : S / berasal : P / dari India : K
मैं ~ maiṃ : S / घर में ~ ghar meṃ : K : में = di dalam / हूँ ~ hūṃ : P => Saya : S / ada : P / di rumah : K`,
    },
    "Gender memengaruhi kata kerja": {
      analogy:
        "Anggap ujung kata kerja Hindi seperti lampu indikator: -ā menyala untuk satu laki-laki, -ī untuk perempuan, -e untuk laki-laki yang banyak.",
      formula: "S + kata kerja -ā / -ī / -e + है",
      steps: [
        "Lihat subjeknya: laki-laki atau perempuan, satu atau banyak?",
        "Pilih ujung kata kerjanya: -ā, -ī, atau -e.",
        "Pakai मैं? Ikuti jenis kelaminmu sendiri: perempuan bilang मैं खाती हूँ.",
      ],
      parse: `सीता ~ Sītā : S / बोलती है ~ boltī hai : P : -ī untuk perempuan => Sita : S / berbicara : P
लड़के ~ laṛke : S / खेलते हैं ~ khelte haiṃ : P : -e untuk laki-laki jamak => Anak-anak laki-laki : S / bermain : P`,
    },
    "Kata serapan yang sama": {
      analogy:
        "Seperti ketemu sepupu jauh di acara keluarga: mukanya mirip karena kakeknya sama, yaitu Sanskerta. Tapi tetap cek dulu, देश artinya negara, bukan desa.",
      formula: "यह + benda + है",
      steps: [
        "Tebak artinya dari kata Indonesia yang mirip: पुस्तक mirip 'pustaka'.",
        "Cek dulu artinya, karena bisa bergeser: देश berarti negara.",
        "Pakai dalam kalimat pendek: यह मेरी भाषा है।",
      ],
      parse: `यह ~ yah : S / मेरी भाषा है ~ merī bhāshā hai : P : भाषा = bahasa => Ini : S / bahasa saya : P
भारत ~ Bhārat : S / बड़ा देश है ~ baṛā desh hai : P : देश = negara, bukan desa => India : S / negara besar : P`,
    },
    "Kata ganti आप, तुम, तू": {
      analogy:
        "Anggap आप, तुम, तू seperti tiga anak tangga keakraban. Makin turun makin akrab, dan tiap anak tangga punya kata bantunya sendiri.",
      formula: "आप + O + P + हैं",
      steps: [
        "Orang asing atau lebih tua? Pakai आप.",
        "Pasangkan kata bantunya: आप हैं, तुम हो, तू है.",
        "आप tetap pakai हैं walaupun lawan bicaranya cuma satu orang.",
      ],
      parse: `आप ~ āp : S : hormat / हिंदी ~ hindī : O / बोलते हैं ~ bolte haiṃ : P : आप selalu pakai हैं => Anda : S / berbicara : P / bahasa Hindi : O
तुम ~ tum : S : akrab / कहाँ से ~ kahāṃ se : K / हो ~ ho : P : हो untuk तुम => Kamu : S / berasal : P / dari mana? : K`,
    },
    "Bentuk jamak: लड़के, किताबें": {
      analogy:
        "Bahasa Indonesia mengulang kata, 'buku-buku'. Bahasa Hindi cukup ganti ujungnya, seperti ganti tutup botol: लड़का jadi लड़के, किताब jadi किताबें.",
      formula: "angka + benda jamak + हैं",
      steps: [
        "Maskulin berakhiran -ā? Ganti jadi -e: लड़का jadi लड़के.",
        "Feminin berakhiran -ī? Ganti jadi -iyāṃ: लड़की jadi लड़कियाँ.",
        "Feminin lainnya tambah -eṃ: किताब jadi किताबें. Kata kerja bantunya jadi हैं.",
      ],
      parse: `मेज़ पर ~ mez par : K / पाँच किताबें ~ pāṃch kitābeṃ : S : -eṃ untuk feminin jamak / हैं ~ haiṃ : P => Di atas meja : K / ada : P / lima buku : S
दो लड़के ~ do laṛke : S : -ā jadi -e / स्कूल ~ skūl : K / जाते हैं ~ jāte haiṃ : P => Dua anak laki-laki : S / pergi : P / ke sekolah : K`,
    },
    "Kepemilikan: का, की, के": {
      analogy:
        "Anggap का, की, के seperti bunglon yang warnanya ikut barang yang dimiliki, bukan pemiliknya. Rumah (maskulin) pakai का, ibu (feminin) pakai की.",
      formula: "pemilik + का / की / के + benda",
      steps: [
        "Balik urutannya: 'rumah Ram' jadi 'Ram का rumah'.",
        "Lihat barang yang dimiliki: maskulin का, feminin की, maskulin jamak के.",
        "Sama untuk 'saya punya': मेरा, मेरी, मेरे.",
      ],
      parse: `यह ~ yah : S / राम का घर है ~ Rām kā ghar hai : P : का karena घर maskulin => Ini : S / rumah Ram : P
सीता की माँ ~ Sītā kī māṃ : S : की karena माँ feminin / डॉक्टर है ~ ḍôkṭar hai : P => Ibu Sita : S / (seorang) dokter : P`,
    },
    "Meminta dengan sopan: दीजिए": {
      analogy:
        "Akhiran -iye itu seperti kata 'tolong' yang sudah menempel di kata kerja. लाओ terdengar menyuruh teman, लाइए terdengar sopan ke pelayan.",
      formula: "कृपया + O + kata kerja -iye",
      steps: [
        "Ambil batang kata kerjanya: ला (bawa), दिखा (perlihatkan).",
        "Tambah -iye: लाइए, दिखाइए.",
        "Hafalkan yang tidak beraturan: देना jadi दीजिए, लेना jadi लीजिए.",
        "Mau lebih halus? Taruh कृपया di depan.",
      ],
      parse: `कृपया ~ kṛpayā : K : supaya lebih halus / बिल ~ bil : O / लाइए ~ lāiye : P : -iye = sopan => Tolong : K / bawakan : P / tagihannya : O
मेनू ~ menū : O / दिखाइए ~ dikhāiye : P => (Anda) : S : tidak diucapkan / perlihatkan : P / menunya : O`,
    },
    "Jam dan hari: बजे dan को": {
      analogy:
        "Anggap बजे seperti bunyi 'teng' jam dinding: पाँच बजे artinya jam sudah berbunyi lima kali. Untuk hari, tempel को seperti kata 'pada'.",
      formula: "S + angka + बजे + P",
      steps: [
        "Jam: angka + बजे, misalnya पाँच बजे.",
        "Hari: nama hari + को, misalnya सोमवार को.",
        "Taruh keterangan waktunya sebelum kata kerja, dan kata kerja tetap di akhir.",
      ],
      parse: `मैं ~ maiṃ : S / सात बजे ~ sāt baje : K : बजे = pukul / उठता हूँ ~ uṭhtā hūṃ : P => Saya : S / bangun : P / pukul tujuh : K
हम ~ ham : S / शनिवार को ~ shanivār ko : K : को = pada (hari) / मिलेंगे ~ mileṃge : P => Kita : S / akan bertemu : P / hari Sabtu : K`,
    },
    "Letak: के पास, के सामने, के पीछे": {
      analogy:
        "Seperti memberi arah ke kos teman: 'minimarket, depannya'. Bahasa Hindi juga sebut patokannya dulu, baru के सामने (di depan).",
      formula: "patokan + के + पास / सामने / पीछे",
      steps: [
        "Sebut patokannya dulu: डाकघर (kantor pos).",
        "Tambah के, jangan dilupakan.",
        "Tutup dengan letaknya: पास dekat, सामने depan, पीछे belakang.",
      ],
      parse: `बैंक ~ baiṃk : S / डाकघर के सामने ~ ḍākghar ke sāmne : K : के सामने = di depan / है ~ hai : P => Bank : S / ada : P / di depan kantor pos : K
गाड़ी ~ gāṛī : S / घर के पीछे ~ ghar ke pīchhe : K : के पीछे = di belakang / है ~ hai : P => Mobil : S / ada : P / di belakang rumah : K`,
    },
    "Sedang berlangsung: रहा है": {
      analogy:
        "Anggap रहा है seperti status 'sedang dalam perjalanan' di aplikasi ojek. Kegiatannya belum selesai, masih berlangsung sekarang.",
      formula: "S + O + batang + रहा + है",
      steps: [
        "Ambil batang kata kerjanya: सीख (belajar), देख (menonton).",
        "Tambah रहा, रही, atau रहे sesuai gender dan jumlah subjek.",
        "Tutup dengan हूँ, है, atau हैं.",
      ],
      parse: `मैं ~ maiṃ : S / हिंदी ~ hindī : O / सीख रहा हूँ ~ sīkh rahā hūṃ : P : रहा = sedang (lk) => Saya : S / sedang belajar : P / bahasa Hindi : O
बच्चे ~ bachche : S / टीवी ~ ṭīvī : O / देख रहे हैं ~ dekh rahe haiṃ : P : रहे untuk jamak => Anak-anak : S / sedang menonton : P / TV : O`,
    },
    "Suka dan butuh: मुझे पसंद है": {
      analogy:
        "Pikirkan seperti kalimat 'Musik itu menyenangkan bagiku'. Musiknya yang jadi pusat kalimat, kamu cuma penerimanya. Makanya pakai मुझे, bukan मैं.",
      formula: "मुझे + benda + पसंद है",
      steps: [
        "Ganti मैं dengan मुझे (kepada saya).",
        "Sebut benda yang disukai atau dibutuhkan.",
        "Tutup dengan पसंद है (suka) atau चाहिए (butuh). है ikut bendanya.",
      ],
      parse: `मुझे ~ mujhe : S : मुझे = kepada saya / संगीत ~ saṅgīt : O : है ikut kata ini / पसंद है ~ pasand hai : P => Saya : S / suka : P / musik : O
मुझे ~ mujhe : S / एक नई किताब ~ ek naī kitāb : O / चाहिए ~ chāhie : P : चाहिए = dibutuhkan => Saya : S / butuh : P / buku baru : O`,
    },
    // A2–B1
    "Bentuk lampau mengikuti gender": {
      analogy:
        "Kata kerja lampau Hindi seperti bunglon yang bisa melirik ke dua arah. Tanpa ने, warnanya ikut subjek: वह गया. Begitu subjek dapat ने, ia berpaling ke objek: मैंने चाय पी, karena चाय feminin.",
      formula: "S + ने + O + P (ikut O)",
      steps: [
        "Kata kerjanya intransitif seperti जाना, आना? Akhirannya ikut subjek: -ā, -ī, -e.",
        "Transitif seperti खाना, पीना, लिखना? Beri ने pada subjeknya.",
        "Setelah ने, kata kerja ikut gender objek. Bukan लड़की ने पत्र लिखी, tapi लिखा, karena पत्र maskulin.",
      ],
      parse: `वह ~ vah : S / कल ~ kal : K / दिल्ली ~ Dillī : K / आई ~ āī : P : -ī karena subjek perempuan => Dia : S / datang : P / ke Delhi : K / kemarin : K
मैंने ~ maiṃne : S : ने karena kata kerja transitif / चाय ~ chāy : O : feminin / पी ~ pī : P : ikut चाय => Saya : S / minum : P / teh : O`,
    },
    "Kebiasaan dan latar masa lalu: करता था, कर रहा था": {
      analogy:
        "था itu seperti cap 'dulu' di album foto lama. करता था adalah foto kebiasaan yang sering diulang, sedangkan कर रहा था adalah foto satu momen yang sedang berlangsung waktu itu.",
      formula: "S + O + batang + -tā / रहा + था",
      steps: [
        "Kebiasaan dulu? Batang + -tā/-tī/-te, lalu था: खेलता था.",
        "Sedang berlangsung waktu itu? Batang + रहा/रही/रहे, lalu था: देख रहा था.",
        "Sesuaikan semuanya dengan subjek: perempuan थी, jamak थे.",
        "Jangan pakai ने di sini, walau kata kerjanya transitif.",
      ],
      parse: `वह ~ vah : S / पहले ~ pahle : K / दिल्ली में ~ Dillī meṃ : K / रहती थी ~ rahtī thī : P : kebiasaan, subjek perempuan => Dulu : K / dia : S / tinggal : P / di Delhi : K
मैं ~ maiṃ : S : tanpa ने / टीवी ~ ṭīvī : O / देख रहा था ~ dekh rahā thā : P : sedang, masa lalu => Saya : S / sedang menonton : P / TV : O`,
    },
    "Masa depan: -ūṃgā dan -egā": {
      analogy:
        "Akhiran masa depan Hindi seperti tiket bioskop yang dicetak dengan nama penontonnya. जाऊँगा cuma berlaku untuk 'saya' laki-laki, जाएगी untuk 'dia' perempuan.",
      formula: "S + O + batang + -ūṃgā / -egā / -eṃge",
      steps: [
        "Ambil batang kata kerjanya: जा, सीख, देख.",
        "Pasang akhiran sesuai pelaku: मैं -ūṃgā, वह -egā, हम/आप/वे -eṃge.",
        "Perempuan? Ganti -gā jadi -gī. मैं tetap -ūṃ-: मैं करूँगी, bukan मैं करेगी.",
      ],
      parse: `मैं ~ maiṃ : S / कल ~ kal : K / जाऊँगा ~ jāūṃgā : P : -ūṃgā untuk मैं (lk) => Saya : S / akan pergi : P / besok : K
वह ~ vah : S / हिंदी ~ hindī : O / सीखेगी ~ sīkhegī : P : -egī untuk dia (pr) => Dia : S / akan belajar : P / bahasa Hindi : O`,
    },
    "Perbandingan: से ज़्यादा dan सबसे": {
      analogy:
        "Bayangkan timbangan di pasar: taruh dulu pembandingnya dengan से, baru sebut hasilnya. बस से तेज़ artinya 'dari bus, lebih cepat'. सबसे artinya 'dari semua', jadi paling.",
      formula: "S + pembanding + से + P + है",
      steps: [
        "Sebut yang dibandingkan, lalu pembandingnya + से: ट्रेन बस से.",
        "Tambah kata sifat dan है. ज़्यादा boleh ditambah, boleh tidak.",
        "Paling? सबसे tepat di depan kata sifat: सबसे अच्छा.",
        "Kata ganti melebur dengan से: मुझसे, bukan मैं से.",
      ],
      parse: `ट्रेन ~ ṭren : S / बस से ~ bas se : K : से = daripada / तेज़ है ~ tez hai : P => Kereta : S / lebih cepat : P / daripada bus : K
यह ~ yah : S / सबसे अच्छा होटल है ~ sabse achchhā hoṭal hai : P : सबसे = paling => Ini : S / hotel terbaik : P`,
    },
    // B2
    "Kalimat pasif: जाना": {
      analogy:
        "Pasif Hindi seperti paket yang 'dikirim pergi': kata kerja lampau dipasangi जाना. बनाया गया artinya 'dibuat', mirip awalan di- dalam bahasa Indonesia, dan pelakunya biasanya disembunyikan.",
      formula: "S + K + kata kerja lampau + जाना + था",
      steps: [
        "Pakai pasif kalau pelakunya tidak penting: jembatan dibangun, hasil diumumkan.",
        "Ambil bentuk lampau kata kerja utama: बनाया, लिया.",
        "Tambah जाना yang dikonjugasi sesuai kala, gender, dan jumlah S: गया था, किए जाएँगे.",
        "Pelaku perlu disebut? Pakai द्वारा (resmi) atau से. Jangan pakai ने dalam pasif.",
      ],
      parse: `यह पुल ~ yah pul : S / 1990 में ~ 1990 meṃ : K / बनाया गया था ~ banāyā gayā thā : P : lampau + जाना = di- => Jembatan ini : S / dibangun : P / pada tahun 1990 : K
यह फ़ैसला ~ yah faislā : S / समिति द्वारा ~ samiti dvārā : Pel : pelaku, द्वारा = oleh / लिया गया ~ liyā gayā : P => Keputusan ini : S / diambil : P / oleh komite : Pel`,
    },
    "Pengandaian: अगर … तो": {
      analogy:
        "अगर … तो seperti dua gerbong yang digandeng: gerbong अगर membawa syaratnya, gerbong तो membawa akibatnya. Untuk penyesalan 'kalau saja tadi…', dua-duanya pakai -tā tanpa था.",
      formula: "अगर + S + P, + तो + S + P",
      steps: [
        "Buka syarat dengan अगर, buka akibat dengan तो.",
        "Syaratnya masih mungkin? Akibatnya pakai bentuk masa depan: तो हम नहीं जाएँगे.",
        "Pengandaian tidak nyata? Kedua bagian pakai -tā/-tī/-te tanpa kata bantu: निकलता, छूटती.",
        "Jangan tambah था, nanti maknanya berubah jadi kebiasaan masa lalu.",
      ],
      parse: `अगर बारिश हुई ~ agar bārish huī : K : anak kalimat pengandaian / तो हम ~ to ham : S : तो pembuka akibat / नहीं जाएँगे ~ nahīṃ jāeṃge : P => Kalau hujan : K / kita : S / tidak akan pergi : P
अगर मैं जल्दी निकलता ~ agar maiṃ jaldī nikaltā : K : pengandaian tidak nyata / तो ट्रेन ~ to ṭren : S / नहीं छूटती ~ nahīṃ chhūṭtī : P : -tī tanpa था => Kalau saya berangkat lebih awal : K / keretanya : S / tidak akan terlewat : P`,
    },
    "Kalimat relatif: जो … वह": {
      analogy:
        "जो … वह seperti panggilan antrean di bank: 'Yang memegang nomor 12, dia silakan ke loket.' जो memperkenalkan orangnya dulu, lalu वह menunjuk balik ke orang yang sama.",
      formula: "जो + anak kalimat, + वह + P",
      steps: [
        "Taruh anak kalimat dengan जो di depan: जो सहकर्मी मेरी मदद करता है.",
        "Buka induk kalimat dengan pasangannya: वह, वहाँ, atau तब.",
        "Sebelum ने atau postposisi, जो berubah jadi जिस-: जिसने, जिसे, जिससे.",
      ],
      parse: `जो सहकर्मी मेरी मदद करता है ~ jo sahkarmī merī madad kartā hai : S : anak kalimat dengan जो / वह ~ vah : S : menunjuk balik / दिल्ली से ~ Dillī se : K / है ~ hai : P => Rekan kerja yang membantu saya : S / berasal : P / dari Delhi : K
जब मैं पहुँचा ~ jab maiṃ pahuṃchā : K : anak kalimat waktu / तब बैठक ~ tab baiṭhak : S : तब = saat itu / शुरू हो चुकी थी ~ shurū ho chukī thī : P => Ketika saya tiba : K / rapat : S / sudah dimulai : P`,
    },
    "Kalimat tidak langsung: कहा कि": {
      analogy:
        "कि itu seperti tanda kutip yang tidak kelihatan. Setelah कहा कि, ucapan orangnya hampir disalin utuh, dan kalanya tidak digeser seperti dalam bahasa Inggris.",
      formula: "S + ने + कहा + कि + anak kalimat",
      steps: [
        "Mulai dengan pelapor + ने + कहा, बताया, atau पूछा.",
        "Tambah कि, lalu salin isi ucapannya. Kalanya tidak perlu digeser.",
        "Pertanyaan ya/tidak? Tambah क्या setelah कि.",
        "Jangan lupa ने untuk कहना dan पूछना di kala lampau: उसने कहा, bukan वह कहा.",
      ],
      parse: `उसने ~ usne : S : ने karena कहना transitif / कहा ~ kahā : P / कि वह थकी हुई है ~ ki vah thakī huī hai : O : anak kalimat sebagai objek => Dia : S / bilang : P / bahwa dia lelah : O
माँ ने ~ māṃ ne : S / पूछा ~ pūchhā : P / कि क्या मैंने खाना खाया ~ ki kyā maiṃne khānā khāyā : O : क्या = penanda ya/tidak => Ibu : S / bertanya : P / apakah saya sudah makan : O`,
    },
    // C1
    "Kosakata Sanskerta (tatsama) untuk register resmi": {
      analogy:
        "Pilih kata Hindi seperti memilih baju: ज़रूरत dan मदद itu kaos santai, आवश्यकता dan सहायता itu kemeja batik untuk acara resmi. Badannya, yaitu tata bahasanya, tetap sama.",
      formula: "हमें + O + की + P",
      steps: [
        "Lihat situasinya: obrolan santai, atau surat, berita, dan pidato?",
        "Situasi resmi? Tukar kata sehari-hari dengan padanan tatsama: मदद jadi सहायता, ज़रूरत jadi आवश्यकता.",
        "Susunan kalimatnya tidak usah diubah.",
        "Hati-hati, kata tatsama terdengar kaku kalau dipakai ngobrol dengan teman.",
      ],
      parse: `हमें ~ hameṃ : S : = kepada kami / आपकी सहायता की ~ āpkī sahāyatā kī : O : सहायता = bantuan (resmi) / आवश्यकता है ~ āvashyaktā hai : P : आवश्यकता = keperluan (resmi) => Kami : S / memerlukan : P / bantuan Anda : O
हमें ~ hameṃ : S / तुम्हारी मदद की ~ tumhārī madad kī : O : मदद = bantuan (santai) / ज़रूरत है ~ zarūrat hai : P => Kami : S / butuh : P / bantuanmu : O`,
    },
    "Kata kerja majemuk (संयुक्त क्रिया)": {
      analogy:
        "Kata kerja bantu di sini seperti stiker di ujung chat: isinya sama, rasanya beda. खा गया berarti makan sampai habis, दे दी berarti memberikan ke orang lain, सीख लिया berarti belajar sampai bisa.",
      formula: "S + O + batang + जाना / देना / लेना",
      steps: [
        "Ambil batang kata kerja utama: खा, दे, सीख.",
        "Pilih kata kerja bantu sesuai nuansa: जाना tuntas, देना untuk orang lain, लेना untuk diri sendiri, डालना tiba-tiba.",
        "Kata kerja bantunya yang dikonjugasi: खा गया, दे दी, सीख लिया.",
        "Di kalimat negatif dengan नहीं, biasanya cukup kata kerja tunggal: नहीं खाया.",
      ],
      parse: `वह ~ vah : S : tanpa ने karena जाना / सारा खाना ~ sārā khānā : O / खा गया ~ khā gayā : P : गया = sampai habis => Dia : S / menghabiskan : P / semua makanan : O
मैंने ~ maiṃne : S / उसे ~ use : K : = kepadanya / किताब ~ kitāb : O / दे दी ~ de dī : P : दी ikut किताब (pr) => Saya : S / memberikan : P / buku itu : O / kepadanya : K`,
    },
    "Penghubung argumen resmi": {
      analogy:
        "Penghubung resmi itu seperti lem khusus untuk esai. यद्यपि … तथापि bekerja berpasangan, seperti 'meskipun … namun' di pidato kepala sekolah. Untuk ngobrol, cukup lem biasa: हालाँकि, इसलिए.",
      formula: "यद्यपि + S + P, + तथापि + P",
      steps: [
        "Tentukan hubungannya: pertentangan, akibat, atau penjelasan.",
        "Pertentangan resmi? Pasangkan यद्यपि di anak kalimat dan तथापि di induk kalimat.",
        "Akibat pakai अतः, penjelasan pakai अर्थात्, perbandingan pakai जबकि.",
        "Hati-hati, जबकि berarti 'sedangkan', bukan 'ketika'.",
      ],
      parse: `यद्यपि योजना महँगी है ~ yadyapi yojnā mahaṃgī hai : K : anak kalimat pertentangan / तथापि ~ tathāpi : K : = namun / आवश्यक है ~ āvashyak hai : P => Meskipun rencana ini mahal : K / namun : K / (rencana ini) : S : tidak diucapkan / perlu : P
अतः ~ ataḥ : K : = oleh karena itu / हमें ~ hameṃ : S / और प्रमाण ~ aur pramāṇ : O / चाहिए ~ chāhie : P => Oleh karena itu : K / kita : S / memerlukan : P / lebih banyak bukti : O`,
    },
    "Bentuk partisip: करते हुए, किया हुआ": {
      analogy:
        "Partisip itu seperti dua jenis rekaman. गाते हुए seperti video yang sedang diputar: 'sambil bernyanyi'. लिखा हुआ seperti foto hasil jadi: 'yang tertulis', dan dipakai sebagai kata sifat.",
      formula: "S + O + batang + -te हुए + P",
      steps: [
        "Sambil melakukan sesuatu? Batang + -te हुए: गाते हुए.",
        "Keadaan hasil? Bentuk lampau + हुआ: लिखा हुआ, थका हुआ.",
        "Sebagai kata sifat, sesuaikan dengan bendanya: थकी हुई औरत.",
        "Sebagai keterangan 'sambil', bentuknya tetap गाते हुए walau subjeknya perempuan.",
      ],
      parse: `वह ~ vah : S / गाना गाते हुए ~ gānā gāte hue : K : -te हुए = sambil / काम करती है ~ kām kartī hai : P => Dia : S / bekerja : P / sambil bernyanyi : K
थका हुआ आदमी ~ thakā huā ādmī : S : थका हुआ = kata sifat / सो गया ~ so gayā : P => Laki-laki yang kelelahan itu : S / tertidur : P`,
    },
    // C2
    "Surat resmi (औपचारिक पत्र)": {
      analogy:
        "Surat resmi Hindi itu seperti formulir yang kolomnya sudah tercetak: सेवा में di atas, lalu विषय, महोदय, isi, dan भवदीय di bawah. Tugasmu tinggal mengisi kolomnya dengan sopan.",
      formula: "सविनय + निवेदन है + कि + O (pasif)",
      steps: [
        "Buka dengan सेवा में, lalu jabatan penerima + जी.",
        "Tulis विषय, sapa dengan महोदय atau महोदया, dan mulai isi dengan सविनय निवेदन है कि.",
        "Ajukan permohonan dengan pasif sopan: दिया जाए.",
        "Tutup dengan भवदीय. Penulis perempuan pakai भवदीया.",
      ],
      parse: `सविनय ~ savinay : K : = dengan hormat / निवेदन है ~ nivedan hai : P : = saya mohon / कि मुझे दो दिन का अवकाश दिया जाए ~ ki mujhe do din kā avkāsh diyā jāe : O : anak kalimat sebagai objek, pasif sopan => Dengan hormat : K / (saya) : S : tidak diucapkan / mohon : P / diberi cuti dua hari : O`,
    },
    "Muhavare (मुहावरे) sehari-hari": {
      analogy:
        "Muhavara itu seperti 'banting tulang' dalam bahasa Indonesia: tidak ada tulang yang dibanting, tapi kata kerjanya tetap bisa diubah. ईद का चाँद होना artinya jarang sekali kelihatan.",
      formula: "S + muhavara + P",
      steps: [
        "Hafalkan muhavara sebagai satu paket makna, jangan diterjemahkan per kata.",
        "Ubah kata kerjanya seperti biasa: ईद का चाँद होना jadi ईद का चाँद हो गए हो.",
        "Pasang dalam kalimat utuh, karena muhavara tidak berdiri sendiri seperti peribahasa.",
      ],
      parse: `आजकल ~ ājkal : K / तुम ~ tum : S / ईद का चाँद हो गए हो ~ īd kā chāṃd ho gae ho : P : harfiah 'jadi bulan Idulfitri' => Akhir-akhir ini : K / kamu : S / jarang sekali kelihatan : P
बच्चों ने ~ bachchoṃ ne : S / नाक में दम कर दिया है ~ nāk meṃ dam kar diyā hai : P : muhavara = membuat jengkel sekali => Anak-anak : S / membuat saya sangat jengkel : P`,
    },
    "Register: Hindi, Urdu, dan Hinglish": {
      analogy:
        "Tiga register ini seperti tiga pintu ke rumah yang sama. Tata bahasanya rumahnya, kosakatanya pintunya: शासन pintu depan yang resmi, हुकूमत pintu samping bernuansa Urdu, गवर्नमेंट pintu garasi Hinglish.",
      formula: "S + ने + O + P",
      steps: [
        "Kenali pendengarmu: acara resmi, obrolan santai, atau anak muda kota?",
        "Pilih satu lapisan kosakata: शासन/नीति, हुकूमत/क़ानून, atau गवर्नमेंट/पॉलिसी.",
        "Tata bahasanya tidak berubah, cuma kata-katanya yang ditukar.",
        "Jangan campur ketiganya dalam satu teks resmi.",
      ],
      parse: `शासन ने ~ shāsan ne : S : Sanskerta, resmi / नई नीति ~ naī nīti : O / लागू की ~ lāgū kī : P : की ikut नीति (pr) => Pemerintah : S / menerapkan : P / kebijakan baru : O
गवर्नमेंट ने ~ gavarnmeṃṭ ne : S : Inggris, Hinglish / नई पॉलिसी ~ naī pôlisī : O / लॉन्च की ~ lônch kī : P => Pemerintah : S / meluncurkan : P / kebijakan baru : O`,
    },
    "Alaṅkār dalam sastra dan pidato": {
      analogy:
        "उपमा itu seperti caption 'cantiknya mirip bulan', masih ada kata 'mirip'. रूपक langsung bilang 'hidup adalah perjuangan', tanpa kata pembanding. अनुप्रास seperti jingle iklan yang bunyinya berulang.",
      formula: "S + pembanding + सा + P + है",
      steps: [
        "Cari kata pembanding: सा, जैसा, समान. Ada? Itu उपमा.",
        "Tidak ada, tapi langsung disamakan? Itu रूपक.",
        "Bunyi konsonan yang sama berulang? Itu अनुप्रास.",
      ],
      parse: `उसका मुख ~ uskā mukh : S / चाँद-सा ~ chāṃd-sā : K : सा = bagai, tanda उपमा / सुंदर है ~ sundar hai : P => Wajahnya : S / indah : P / bagai bulan : K
जीवन ~ jīvan : S / एक संघर्ष ~ ek saṅgharsh : Pel : रूपक, tanpa pembanding / है ~ hai : P => Hidup : S / adalah : P / perjuangan : Pel`,
    },
  },
};

export default data;
