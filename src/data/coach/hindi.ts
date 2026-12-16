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
  },
};

export default data;
