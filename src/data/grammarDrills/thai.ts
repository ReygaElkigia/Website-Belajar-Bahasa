import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Thai. */
const data: DrillFile = {
  topics: [
    {
      unit: "kenalan",
      title: "Adalah: เป็น dan คือ",
      body: "Bahasa Indonesia boleh tanpa 'adalah' (saya guru), tetapi bahasa Thai wajib memakai เป็น sebelum pekerjaan, kebangsaan, atau peran: ผมเป็นครู. คือ dipakai untuk menyamakan atau menjelaskan, seperti 'yaitu', dan untuk menyangkal kata benda dipakai ไม่ใช่. Jebakannya: kata sifat tidak memakai เป็น, jadi 'saya lapar' adalah ฉันหิว, bukan ฉันเป็นหิว.",
      examples: `
ฉันเป็นคนอินโดนีเซีย | chan pen khon Indonisia. | Saya orang Indonesia.
นี่คือบ้านของผม | ni khue ban khong phom. | Ini rumah saya.
เขาไม่ใช่หมอ | khao mai chai mo. | Dia bukan dokter.`,
    },
    {
      unit: "angka",
      title: "Penggolong: คน, ตัว, ใบ, เล่ม",
      body: "Saat menghitung, urutannya benda + angka + penggolong: แมวสองตัว (dua ekor kucing). Penggolong mirip 'ekor' atau 'buah', tetapi wajib dan lebih beragam: คน untuk orang, ตัว untuk hewan dan baju, ใบ untuk tas dan tiket, เล่ม untuk buku. Jebakannya: angka tidak boleh di depan benda seperti 'dua kucing'.",
      examples: `
นักเรียนสามคน | nak rian sam khon. | tiga orang siswa
ฉันมีแมวสองตัว | chan mi maeo song tua. | Saya punya dua ekor kucing.
เขาซื้อหนังสือห้าเล่ม | khao sue nangsue ha lem. | Dia membeli lima buku.`,
    },
    {
      unit: "makan",
      title: "Meminta dengan sopan: ขอ dan ช่วย … หน่อย",
      body: "Untuk meminta barang, pakai ขอ + benda: ขอน้ำเปล่า. Untuk meminta orang lain melakukan sesuatu, pakai ช่วย + kata kerja, dan tambahkan หน่อย di akhir agar terdengar lembut. Jebakannya: ขอ + kata kerja berarti meminta izin untuk diri sendiri (ขอดูหน่อย, boleh saya lihat), bukan 'tolong' untuk orang lain.",
      examples: `
ขอเมนูหน่อยครับ | kho menu noi khrap. | Minta menunya, ya. (penutur pria)
ช่วยเก็บเงินด้วยค่ะ | chuai kep ngoen duai kha. | Tolong, saya mau bayar. (penutur wanita)
ช่วยพูดช้าๆ หน่อย | chuai phut cha cha noi. | Tolong bicara pelan-pelan.`,
    },
    {
      unit: "waktu",
      title: "Jam sehari-hari: โมง, บ่าย, ทุ่ม, ตี",
      body: "Percakapan sehari-hari memakai sistem enam jam: pagi … โมงเช้า, siang บ่าย … โมง, sore … โมงเย็น, malam … ทุ่ม, dan dini hari ตี …. Jam 12 siang adalah เที่ยง dan tengah malam เที่ยงคืน. Jebakannya: jam 1 siang adalah บ่ายโมง, dan jam 8 malam adalah สองทุ่ม (jam kedua malam), bukan แปดทุ่ม.",
      examples: `
ตอนนี้เก้าโมงเช้า | ton ni kao mong chao. | Sekarang jam sembilan pagi.
เจอกันบ่ายสามโมง | choe kan bai sam mong. | Sampai jumpa jam tiga sore.
ฉันนอนสี่ทุ่ม | chan non si thum. | Saya tidur jam sepuluh malam.`,
    },
    {
      unit: "arah",
      title: "Letak: อยู่ dan kata tempat",
      body: "Letak dinyatakan dengan benda + อยู่ + kata tempat + acuan: ธนาคารอยู่ใกล้โรงแรม. Kata tempat yang sering dipakai: ข้างหน้า (depan), ข้างหลัง (belakang), บน (atas), ใต้ (bawah), ใกล้ (dekat), ตรงข้าม (seberang). Jebakannya: 'ada di' adalah อยู่, bukan มี; มี dipakai bila tempatnya disebut dulu, misalnya ในห้องมีแมว (di kamar ada kucing).",
      examples: `
ห้องน้ำอยู่ข้างหลังร้าน | hong nam yu khang lang ran. | Toilet ada di belakang toko.
ร้านยาอยู่ตรงข้ามธนาคาร | ran ya yu trong kham thanakhan. | Apotek ada di seberang bank.
แมวอยู่ใต้โต๊ะ | maeo yu tai to. | Kucing ada di bawah meja.`,
    },
    {
      unit: "belanja",
      title: "Kata tunjuk: นี่, นี้, นั่น, นั้น",
      body: "นี่ (ini) dan นั่น (itu), bernada turun, berdiri sendiri sebagai kata benda: นี่อะไร (ini apa). นี้ dan นั้น, bernada tinggi, selalu menyusul kata benda atau penggolong: เสื้อตัวนี้ (baju ini). Harga ditanyakan dengan เท่าไร di akhir kalimat. Jebakannya: jangan meniru urutan bahasa Inggris 'this shirt', karena นี้ dan นั้น selalu di belakang.",
      examples: `
นี่ราคาเท่าไร | ni rakha thao rai? | Ini harganya berapa?
เสื้อตัวนี้สวย | suea tua ni suai. | Baju ini bagus.
ขอดูกระเป๋าใบนั้นหน่อย | kho du krapao bai nan noi. | Boleh saya lihat tas itu?`,
    },
    {
      unit: "kegiatan",
      title: "Sedang: กำลัง … อยู่",
      body: "Kegiatan yang sedang berlangsung ditandai กำลัง di depan kata kerja, dan sering ditambah อยู่ di akhir kalimat: ฉันกำลังทำงานอยู่. Kebiasaan tidak memakai penanda apa pun; cukup kata kerja dan keterangan seperti ทุกวัน (setiap hari). Jebakannya: อยู่ di akhir kalimat di sini berarti 'sedang', bukan 'berada'.",
      examples: `
แม่กำลังทำอาหาร | mae kamlang tham ahan. | Ibu sedang memasak.
เขากำลังอาบน้ำอยู่ | khao kamlang ap nam yu. | Dia sedang mandi.
ฉันไปทำงานทุกวัน | chan pai tham ngan thuk wan. | Saya pergi bekerja setiap hari.`,
    },
    {
      unit: "hobi",
      title: "Suka dan ingin: ชอบ dan อยาก",
      body: "ชอบ (suka) diikuti kata kerja atau benda, sedangkan อยาก (ingin) selalu diikuti kata kerja: ฉันอยากไปญี่ปุ่น. Untuk menginginkan benda, pakai อยากได้ (ingin punya), dan untuk cita-cita อยากเป็น. Jebakannya: 'sangat suka' adalah ชอบ … มาก dengan มาก di akhir, bukan di depan seperti 'sangat'.",
      examples: `
ผมชอบเล่นฟุตบอล | phom chop len futbon. | Saya suka bermain sepak bola.
ฉันอยากได้กล้องใหม่ | chan yak dai klong mai. | Saya ingin punya kamera baru.
เขาชอบดูหนังมาก | khao chop du nang mak. | Dia sangat suka menonton film.`,
    },
  ],
  drills: {
    "Urutan kata seperti bahasa Indonesia": `
___ทุกวัน | ฉันดื่มกาแฟ {chan duem kafae} | ฉันกาแฟดื่ม {chan kafae duem} / ดื่มฉันกาแฟ {duem chan kafae} | Saya minum kopi setiap hari. | Urutannya subjek, kata kerja, lalu objek, sama seperti bahasa Indonesia. | chan duem kafae thuk wan.
เขามี___ | บ้านใหญ่ {ban yai} | ใหญ่บ้าน {yai ban} / บ้านเป็นใหญ่ {ban pen yai} | Dia punya rumah besar. | Kata sifat langsung menyusul kata benda yang diterangkannya, tanpa kata penghubung. | khao mi ban yai.
เขา___เก่ง | พูดภาษาไทย {phut phasa thai} | ภาษาไทยพูด {phasa thai phut} / พูดไทยภาษา {phut thai phasa} | Dia pandai berbahasa Thai. | Kata kerja di depan objek, dan ไทย menerangkan ภาษา dari belakang seperti "bahasa Thai". | khao phut phasa thai keng.
? | พ่ออ่านหนังสือ {pho an nangsue} | พ่อหนังสืออ่าน {pho nangsue an} / อ่านพ่อหนังสือ {an pho nangsue} | Ayah membaca buku. | Subjek di depan, lalu kata kerja, lalu objek; kata kerja tidak dipindah ke akhir. | pho an nangsue.
? | เพื่อนใหม่ของฉันใจดี {phuean mai khong chan chai di} | ใหม่เพื่อนของฉันใจดี {mai phuean khong chan chai di} / เพื่อนของฉันใหม่ใจดี {phuean khong chan mai chai di} | Teman baru saya baik hati. | Kata sifat ใหม่ menempel langsung pada kata benda, lalu pemilik ของฉัน di belakangnya. | phuean mai khong chan chai di.
น้องชายชอบ___ | แมวสีขาว {maeo si khao} | สีขาวแมว {si khao maeo} / แมวขาวสี {maeo khao si} | Adik laki-laki saya suka kucing putih. | Warna menyusul kata benda: แมว dulu, lalu สีขาว, seperti "kucing putih". | nong chai chop maeo si khao.`,

    "Partikel sopan ครับ dan ค่ะ": `
ขอบคุณ___ | ครับ {khrap} | ค่ะ {kha (turun)} / คะ {kha (tinggi)} | Terima kasih. (penutur pria) | Penutur pria memakai ครับ, baik dalam pernyataan maupun pertanyaan. | khop khun khrap.
ยินดีที่ได้รู้จัก___ | ค่ะ {kha (turun)} | คะ {kha (tinggi)} / ครับ {khrap} | Senang berkenalan dengan Anda. (penutur wanita) | Wanita menutup pernyataan dan salam dengan ค่ะ bernada turun. | yindi thi dai ruchak kha.
ห้องน้ำอยู่ที่ไหน___ | คะ {kha (tinggi)} | ค่ะ {kha (turun)} / ครับ {khrap} | Toiletnya di mana? (penutur wanita) | Dalam pertanyaan, wanita memakai คะ bernada tinggi, bukan ค่ะ. | hong nam yu thi nai kha?
คุณชื่ออะไร___ | ครับ {khrap} | ค่ะ {kha (turun)} / คะ {kha (tinggi)} | Siapa nama Anda? (penutur pria) | Pria tetap memakai ครับ dalam pertanyaan; ค่ะ dan คะ hanya untuk penutur wanita. | khun chue arai khrap?
? | ผมเป็นคนอินโดนีเซียครับ {phom pen khon Indonisia khrap} | ผมเป็นคนอินโดนีเซียค่ะ {phom pen khon Indonisia kha (turun)} / ผมเป็นคนอินโดนีเซียคะ {phom pen khon Indonisia kha (tinggi)} | Saya orang Indonesia. (penutur pria) | ผม hanya dipakai pria, jadi partikelnya juga harus ครับ. | phom pen khon Indonisia khrap.
? | ฉันไม่เข้าใจค่ะ {chan mai khao chai kha (turun)} | ฉันไม่เข้าใจคะ {chan mai khao chai kha (tinggi)} / ฉันไม่เข้าใจครับ {chan mai khao chai khrap} | Saya tidak mengerti. (penutur wanita) | Kalimat ini pernyataan, jadi wanita memakai ค่ะ bernada turun, bukan คะ. | chan mai khao chai kha.`,

    "Pertanyaan dengan ไหม": `
คุณชอบกาแฟ___ | ไหม {mai (naik)} | ไม่ {mai (turun)} / ใช่ {chai} | Kamu suka kopi? | ไหม bernada naik di akhir kalimat membuat pertanyaan ya atau tidak; ไม่ bernada turun berarti tidak. | khun chop kafae mai?
? | คุณมีพี่น้องไหม {khun mi phi nong mai} | คุณมีไหมพี่น้อง {khun mi mai phi nong} / ไหมคุณมีพี่น้อง {mai khun mi phi nong} | Kamu punya saudara kandung? | ไหม selalu diletakkan di akhir kalimat, tidak di tengah atau di awal. | khun mi phi nong mai?
พรุ่งนี้คุณว่าง___ | ไหม {mai (naik)} | ไม่ {mai (turun)} / อะไร {arai} | Besok kamu senggang? | Pertanyaan ya atau tidak cukup diakhiri ไหม; อะไร berarti apa. | phrung ni khun wang mai?
คุณดื่มเบียร์ไหม ___ครับ | ไม่ดื่ม {mai duem} | ไม่ใช่ {mai chai} / ไม่ไหม {mai mai} | Kamu minum bir? Tidak. (jawaban penutur pria) | Pertanyaan ไหม dijawab dengan mengulang kata kerjanya, bukan dengan ใช่ atau ไม่ใช่. | khun duem bia mai? mai duem khrap.
? | คุณพูดภาษาไทยได้ไหม {khun phut phasa thai dai mai} | คุณพูดภาษาไทยไหมได้ {khun phut phasa thai mai dai} / คุณไหมพูดภาษาไทยได้ {khun mai phut phasa thai dai} | Apakah kamu bisa berbahasa Thai? | ไหม tetap paling akhir, setelah ได้ yang berarti bisa. | khun phut phasa thai dai mai?
กระเป๋าใบนี้แพง___ | ไหม {mai (naik)} | ไม่ {mai (turun)} / เป็นไหม {pen mai} | Apakah tas ini mahal? | Kata sifat langsung diikuti ไหม, tanpa เป็น. | krapao bai ni phaeng mai?`,

    "Nada mengubah arti": `
ร้านกาแฟอยู่ข้าง___โรงเรียน | หน้า {na (turun)} | นา {na (tengah)} / หนา {na (naik)} | Kafe itu ada di depan sekolah. | หน้า bernada turun berarti depan; นา bernada tengah berarti sawah, หนา bernada naik berarti tebal. | ran kafae yu khang na rongrian.
ฉันอยากกิน___ผัด | ข้าว {khao (turun)} | ขาว {khao (naik)} / ข่าว {khao (rendah)} | Saya ingin makan nasi goreng. | ข้าว bernada turun berarti nasi; ขาว bernada naik berarti putih, ข่าว bernada rendah berarti berita. | chan yak kin khao phat.
เขาเลี้ยง___สองตัว | หมา {ma (naik)} | ม้า {ma (tinggi)} / มา {ma (tengah)} | Dia memelihara dua ekor anjing. | หมา bernada naik berarti anjing; ม้า bernada tinggi berarti kuda, มา bernada tengah berarti datang. | khao liang ma song tua.
___ของฉันทำอาหารเก่ง | ป้า {pa (turun)} | ป่า {pa (rendah)} / ปา {pa (tengah)} | Bibi saya pandai memasak. | ป้า bernada turun berarti bibi; ป่า bernada rendah berarti hutan, ปา bernada tengah berarti melempar. | pa khong chan tham ahan keng.
? | ภาษาไทยไม่ยาก {phasa thai mai (turun) yak} | ภาษาไทยไหมยาก {phasa thai mai (naik) yak} / ภาษาไทยยากไม่ {phasa thai yak mai (turun)} | Bahasa Thai tidak sulit. | ไม่ bernada turun berarti tidak dan berada sebelum kata sifat; ไหม bernada naik adalah penanda tanya. | phasa thai mai yak.
? | ฉันซื้อเสื้อตัวใหม่ {chan sue suea (turun) tua mai} | ฉันซื้อเสือตัวใหม่ {chan sue suea (naik) tua mai} / ฉันซื้อเสื่อตัวใหม่ {chan sue suea (rendah) tua mai} | Saya membeli baju baru. | เสื้อ bernada turun berarti baju; เสือ bernada naik berarti harimau, เสื่อ bernada rendah berarti tikar. | chan sue suea tua mai.`,

    "Adalah: เป็น dan คือ": `
ผม___นักศึกษาครับ | เป็น {pen} | อยู่ {yu} / มี {mi} | Saya mahasiswa. (penutur pria) | Pekerjaan atau status memerlukan เป็น sebelum kata benda, walau bahasa Indonesia tanpa "adalah". | phom pen nak sueksa khrap.
? | วันนี้ฉันเหนื่อยมาก {wan ni chan nueai mak} | วันนี้ฉันเป็นเหนื่อยมาก {wan ni chan pen nueai mak} / วันนี้ฉันคือเหนื่อยมาก {wan ni chan khue nueai mak} | Hari ini saya capek sekali. | Kata sifat langsung menjadi predikat; เป็น dan คือ hanya dipakai sebelum kata benda. | wan ni chan nueai mak.
? | ผมชื่อบูดีครับ {phom chue Budi khrap} | ผมเป็นชื่อบูดีครับ {phom pen chue Budi khrap} / ผมชื่อเป็นบูดีครับ {phom chue pen Budi khrap} | Nama saya Budi. (penutur pria) | ชื่อ sendiri berarti "bernama", jadi langsung diikuti nama tanpa เป็น. | phom chue Budi khrap.
เขา___คนไทย เขาเป็นคนลาว | ไม่ใช่ {mai chai} | ไม่ {mai} / ไม่มี {mai mi} | Dia bukan orang Thai, dia orang Laos. | Kata benda disangkal dengan ไม่ใช่; ไม่ saja hanya untuk kata kerja dan kata sifat. | khao mai chai khon thai, khao pen khon Lao.
คุณ___คนอินโดนีเซียใช่ไหม | เป็น {pen} | มี {mi} / ใช่ {chai} | Kamu orang Indonesia, kan? | Kebangsaan memakai เป็น + คน + nama negara; มี berarti punya. | khun pen khon Indonisia chai mai?
อาหารที่ฉันชอบที่สุด___ต้มยำกุ้ง | คือ {khue} | อยู่ {yu} / ของ {khong} | Makanan yang paling saya sukai adalah tom yam udang. | คือ menyamakan dua hal, seperti "adalah" atau "yaitu" dalam penjelasan. | ahan thi chan chop thi sut khue tom yam kung.`,

    "Penggolong: คน, ตัว, ใบ, เล่ม": `
บ้านฉันมีหมาสาม___ | ตัว {tua} | คน {khon} / อัน {an} | Di rumah saya ada tiga ekor anjing. | Hewan dihitung dengan penggolong ตัว. | ban chan mi ma sam tua.
ครอบครัวของผมมีห้า___ | คน {khon} | ตัว {tua} / หลัง {lang} | Keluarga saya ada lima orang. | Orang dihitung dengan คน; ตัว untuk hewan dan หลัง untuk rumah. | khrop khrua khong phom mi ha khon.
? | ฉันซื้อเสื้อสองตัว {chan sue suea song tua} | ฉันซื้อสองเสื้อ {chan sue song suea} / ฉันซื้อสองตัวเสื้อ {chan sue song tua suea} | Saya membeli dua helai baju. | Urutannya benda, angka, lalu penggolong; angka tidak di depan benda. | chan sue suea song tua.
ขอยืมหนังสือสอง___ได้ไหม | เล่ม {lem} | ใบ {bai} / ตัว {tua} | Boleh saya pinjam dua buku? | Buku dihitung dengan เล่ม; ใบ untuk benda pipih atau wadah seperti tiket dan tas. | kho yuem nangsue song lem dai mai?
? | แม่ซื้อไข่สิบฟอง {mae sue khai sip fong} | แม่ซื้อสิบไข่ฟอง {mae sue sip khai fong} / แม่ซื้อไข่ฟองสิบ {mae sue khai fong sip} | Ibu membeli sepuluh butir telur. | Angka selalu di antara benda dan penggolongnya; telur memakai ฟอง. | mae sue khai sip fong.
ช่วยซื้อตั๋วรถไฟสอง___ให้หน่อย | ใบ {bai} | เล่ม {lem} / คน {khon} | Tolong belikan dua tiket kereta. | Tiket, kartu, dan tas dihitung dengan ใบ. | chuai sue tua rot fai song bai hai noi.`,

    "Meminta dengan sopan: ขอ dan ช่วย … หน่อย": `
___น้ำแข็งเพิ่มหน่อยครับ | ขอ {kho} | ช่วย {chuai} / มี {mi} | Minta es batu tambah, ya. (penutur pria) | Untuk meminta barang, pakai ขอ + benda; ช่วย harus diikuti kata kerja. | kho nam khaeng phoem noi khrap.
___ปิดแอร์หน่อยได้ไหมคะ | ช่วย {chuai} | ขอ {kho} / เอา {ao} | Bisa tolong matikan AC-nya? (penutur wanita) | Meminta orang lain berbuat sesuatu memakai ช่วย + kata kerja; ขอปิด berarti saya yang mematikan. | chuai pit ae noi dai mai kha?
? | ขอชิมหน่อยได้ไหม {kho chim noi dai mai} | ช่วยชิมหน่อยได้ไหม {chuai chim noi dai mai} / ชิมขอหน่อยได้ไหม {chim kho noi dai mai} | Boleh saya mencicipi sedikit? | ขอ + kata kerja meminta izin untuk diri sendiri; ช่วย + kata kerja menyuruh orang lain. | kho chim noi dai mai?
น้องคะ ช่วยเอาเมนูมาให้___ค่ะ | หน่อย {noi (rendah)} | น้อย {noi (tinggi)} / มาก {mak} | Dik, tolong bawakan menunya, ya. (penutur wanita) | หน่อย bernada rendah melunakkan permintaan; น้อย bernada tinggi berarti sedikit. | nong kha, chuai ao menu ma hai noi kha.
? | ขอกาแฟเย็นสองแก้วครับ {kho kafae yen song kaeo khrap} | ช่วยกาแฟเย็นสองแก้วครับ {chuai kafae yen song kaeo khrap} / ขอสองแก้วกาแฟเย็นครับ {kho song kaeo kafae yen khrap} | Minta dua gelas kopi dingin. (penutur pria) | ขอ langsung diikuti benda, lalu angka dan penggolong di belakangnya. | kho kafae yen song kaeo khrap.
คุณ___ถ่ายรูปให้หน่อยได้ไหมครับ | ช่วย {chuai} | ขอ {kho} / ให้ {hai} | Bisa tolong fotokan saya? (penutur pria) | Yang memotret adalah lawan bicara, jadi pakai ช่วย + kata kerja. | khun chuai thai rup hai noi dai mai khrap?`,

    "Jam sehari-hari: โมง, บ่าย, ทุ่ม, ตี": `
ร้านเปิดแปด___เช้า | โมง {mong} | ทุ่ม {thum} / ตี {ti} | Toko buka jam delapan pagi. | Jam pagi memakai angka + โมงเช้า. | ran poet paet mong chao.
เราเจอกันสอง___ที่หน้าโรงหนัง | ทุ่ม {thum} | โมง {mong} / ตี {ti} | Kita bertemu jam delapan malam di depan bioskop. | Jam 7 sampai 11 malam dihitung dengan ทุ่ม mulai dari satu: jam 8 malam adalah สองทุ่ม. | rao choe kan song thum thi na rong nang.
? | ผมกินข้าวกลางวันตอนบ่ายโมง {phom kin khao klang wan ton bai mong} | ผมกินข้าวกลางวันตอนหนึ่งโมงบ่าย {phom kin khao klang wan ton nueng mong bai} / ผมกินข้าวกลางวันตอนบ่ายหนึ่งทุ่ม {phom kin khao klang wan ton bai nueng thum} | Saya makan siang jam satu siang. | Jam satu siang adalah บ่ายโมง: บ่าย di depan dan tanpa angka หนึ่ง. | phom kin khao klang wan ton bai mong.
เครื่องบินออก___ห้า | ตี {ti} | ทุ่ม {thum} / โมง {mong} | Pesawatnya berangkat jam lima subuh. | Jam 1 sampai 5 dini hari memakai ตี di depan angka. | khrueang bin ok ti ha.
? | ประชุมเริ่มสี่โมงเย็น {prachum roem si mong yen} | ประชุมเริ่มสี่ทุ่มเย็น {prachum roem si thum yen} / ประชุมเริ่มเย็นสี่โมง {prachum roem yen si mong} | Rapat mulai jam empat sore. | Jam 4 sampai 6 sore memakai angka + โมงเย็น; ทุ่ม hanya untuk malam. | prachum roem si mong yen.
ตอนนี้สามทุ่ม___แล้ว | ครึ่ง {khrueng} | กลาง {klang} / ครั้ง {khrang} | Sekarang sudah jam setengah sepuluh malam. | ครึ่ง (setengah) ditaruh setelah jamnya: สามทุ่มครึ่ง berarti 21.30. | ton ni sam thum khrueng laeo.`,

    "Letak: อยู่ dan kata tempat": `
สถานีรถไฟ___ใกล้ตลาด | อยู่ {yu} | เป็น {pen} / มี {mi} | Stasiun kereta ada di dekat pasar. | Letak benda dinyatakan dengan อยู่, bukan เป็น atau มี. | sathani rot fai yu klai talat.
กุญแจอยู่___โต๊ะ | บน {bon} | ใต้ {tai} / ใน {nai} | Kuncinya ada di atas meja. | บน berarti di atas; ใต้ di bawah dan ใน di dalam. | kunchae yu bon to.
? | ข้างหน้าโรงเรียนมีร้านกาแฟ {khang na rongrian mi ran kafae} | ข้างหน้าโรงเรียนอยู่ร้านกาแฟ {khang na rongrian yu ran kafae} / ร้านกาแฟมีข้างหน้าโรงเรียน {ran kafae mi khang na rongrian} | Di depan sekolah ada kafe. | Bila tempat disebut dulu, pakai มี; อยู่ dipakai bila bendanya disebut dulu. | khang na rongrian mi ran kafae.
ไปรษณีย์อยู่___ธนาคาร | ตรงข้าม {trong kham} | ข้างใน {khang nai} / ใต้ {tai} | Kantor pos ada di seberang bank. | ตรงข้าม berarti di seberang dan langsung diikuti tempat acuannya. | praisani yu trong kham thanakhan.
? | ห้องของฉันอยู่ชั้นสาม {hong khong chan yu chan sam} | ห้องของฉันมีชั้นสาม {hong khong chan mi chan sam} / ห้องของฉันชั้นสามอยู่ {hong khong chan chan sam yu} | Kamar saya ada di lantai tiga. | Pola benda + อยู่ + tempat; มี mengubah artinya menjadi "punya". | hong khong chan yu chan sam.
ธนาคาร___ที่ไหนครับ | อยู่ {yu} | เป็น {pen} / มี {mi} | Banknya di mana? (penutur pria) | Menanyakan letak memakai อยู่ที่ไหน. | thanakhan yu thi nai khrap?`,

    "Kata tunjuk: นี่, นี้, นั่น, นั้น": `
รองเท้าคู่___ราคาเท่าไร | นี้ {ni (tinggi)} | นี่ {ni (turun)} / นั่น {nan (turun)} | Sepasang sepatu ini harganya berapa? | Setelah penggolong seperti คู่, pakai นี้ bernada tinggi; นี่ dan นั่น berdiri sendiri. | rongthao khu ni rakha thao rai?
___อะไรคะ | นั่น {nan (turun)} | นั้น {nan (tinggi)} / นี้ {ni (tinggi)} | Itu apa? (penutur wanita) | Tanpa kata benda, pakai นั่น bernada turun; นั้น dan นี้ harus menyusul kata benda. | nan arai kha?
? | ผมเอาอันนั้นครับ {phom ao an nan khrap} | ผมเอานั้นอันครับ {phom ao nan (tinggi) an khrap} / ผมเอานั่นอันครับ {phom ao nan (turun) an khrap} | Saya ambil yang itu. (penutur pria) | Penggolong datang dulu, lalu นั้น di belakangnya: อันนั้น. | phom ao an nan khrap.
มะม่วงกิโลละ___ | เท่าไร {thao rai} | กี่ {ki} / อะไร {arai} | Mangga sekilonya berapa? | Harga ditanyakan dengan เท่าไร; กี่ harus diikuti penggolong. | mamuang kilo la thao rai?
? | นี่กระเป๋าของฉัน {ni krapao khong chan} | นี้กระเป๋าของฉัน {ni (tinggi) krapao khong chan} / นี้คือกระเป๋าของฉัน {ni (tinggi) khue krapao khong chan} | Ini tas saya. | Di awal kalimat tanpa kata benda di depannya, pakai นี่ bernada turun. | ni krapao khong chan.
ร้าน___ขายของถูก | นั้น {nan (tinggi)} | นั่น {nan (turun)} / นี่ {ni (turun)} | Toko itu menjual barang murah. | Kata tunjuk setelah kata benda memakai bentuk bernada tinggi: ร้านนั้น. | ran nan khai khong thuk.`,

    "Sedang: กำลัง … อยู่": `
ตอนนี้พ่อ___ดูข่าวอยู่ | กำลัง {kamlang} | เคย {khoei} / แล้ว {laeo} | Sekarang ayah sedang menonton berita. | กำลัง di depan kata kerja menandai kegiatan yang sedang berlangsung. | ton ni pho kamlang du khao yu.
น้องกำลังทำการบ้าน___ | อยู่ {yu} | เคย {khoei} / จะ {cha} | Adik sedang mengerjakan PR. | อยู่ di akhir kalimat menegaskan bahwa kegiatan masih berlangsung. | nong kamlang tham kan ban yu.
? | ผมกำลังขับรถอยู่ครับ {phom kamlang khap rot yu khrap} | ผมขับรถกำลังอยู่ครับ {phom khap rot kamlang yu khrap} / ผมอยู่กำลังขับรถครับ {phom yu kamlang khap rot khrap} | Saya sedang menyetir. (penutur pria) | Urutannya กำลัง + kata kerja + objek + อยู่. | phom kamlang khap rot yu khrap.
? | ฉันตื่นหกโมงเช้าทุกวัน {chan tuen hok mong chao thuk wan} | ฉันกำลังตื่นหกโมงเช้าทุกวัน {chan kamlang tuen hok mong chao thuk wan} / ฉันตื่นหกโมงเช้าทุกวันอยู่ {chan tuen hok mong chao thuk wan yu} | Saya bangun jam enam pagi setiap hari. | Kebiasaan tidak memakai กำลัง atau อยู่; cukup kata kerja dan keterangan waktu. | chan tuen hok mong chao thuk wan.
เขา___คุยโทรศัพท์ รอสักครู่นะ | กำลัง {kamlang} | เคย {khoei} / แล้ว {laeo} | Dia sedang menelepon, tunggu sebentar ya. | Kegiatan yang terjadi saat ini memakai กำลัง sebelum kata kerja. | khao kamlang khui thorasap, ro sak khru na.
คุณ___ทำอะไรอยู่ | กำลัง {kamlang} | เคย {khoei} / จะ {cha} | Kamu sedang apa? | Pertanyaan "sedang apa" memakai กำลัง + ทำอะไร + อยู่. | khun kamlang tham arai yu?`,

    "Suka dan ingin: ชอบ dan อยาก": `
ฉันอยาก___รองเท้าคู่ใหม่ | ได้ {dai} | เป็น {pen} / ชอบ {chop} | Saya ingin punya sepasang sepatu baru. | อยาก tidak langsung diikuti benda; untuk menginginkan barang pakai อยากได้. | chan yak dai rongthao khu mai.
? | น้องสาวชอบวาดรูปมาก {nong sao chop wat rup mak} | น้องสาวมากชอบวาดรูป {nong sao mak chop wat rup} / น้องสาวชอบมากวาดรูป {nong sao chop mak wat rup} | Adik perempuan saya sangat suka menggambar. | มาก diletakkan di akhir, setelah kegiatan yang disukai. | nong sao chop wat rup mak.
วันหยุดนี้ผม___ไปตกปลา | อยาก {yak} | ชอบ {chop} / เป็น {pen} | Liburan ini saya ingin pergi memancing. | Keinginan untuk waktu tertentu memakai อยาก; ชอบ untuk kesukaan umum. | wan yut ni phom yak pai tok pla.
ฉัน___ชอบอาหารเผ็ด | ไม่ {mai} | ไม่ใช่ {mai chai} / ไม่มี {mai mi} | Saya tidak suka makanan pedas. | ชอบ disangkal dengan ไม่ di depannya; ไม่ใช่ untuk menyangkal kata benda. | chan mai chop ahan phet.
? | คุณชอบทำอะไรตอนว่าง {khun chop tham arai ton wang} | คุณชอบอะไรทำตอนว่าง {khun chop arai tham ton wang} / คุณทำอะไรชอบตอนว่าง {khun tham arai chop ton wang} | Kamu suka melakukan apa saat senggang? | ชอบ langsung diikuti kata kerja, dan อะไร menempati posisi objek. | khun chop tham arai ton wang?
? | ลูกอยากเป็นนักร้อง {luk yak pen nak rong} | ลูกอยากนักร้อง {luk yak nak rong} / ลูกอยากได้นักร้อง {luk yak dai nak rong} | Anak saya ingin menjadi penyanyi. | Cita-cita memakai อยากเป็น + pekerjaan; อยาก tidak bisa langsung diikuti kata benda. | luk yak pen nak rong.`,

    "Sudah dan pernah: แล้ว dan เคย": `
เขากลับบ้าน___ | แล้ว {laeo} | เคย {khoei} / จะ {cha} | Dia sudah pulang. | แล้ว di akhir kalimat menandai sesuatu sudah terjadi. | khao klap ban laeo.
ฉัน___ไปภูเก็ต | เคย {khoei} | แล้ว {laeo} / กำลัง {kamlang} | Saya pernah ke Phuket. | Pengalaman ditandai เคย di depan kata kerja. | chan khoei pai Phuket.
? | ฉันยังไม่เคยกินทุเรียน {chan yang mai khoei kin thurian} | ฉันไม่ยังเคยกินทุเรียน {chan mai yang khoei kin thurian} / ฉันยังไม่กินทุเรียนเคย {chan yang mai kin thurian khoei} | Saya belum pernah makan durian. | Belum pernah adalah ยังไม่เคย, dan seluruhnya diletakkan sebelum kata kerja. | chan yang mai khoei kin thurian.
คุณกินข้าวหรือ___ | ยัง {yang} | แล้ว {laeo} / เคย {khoei} | Kamu sudah makan belum? | Pertanyaan "sudah … belum" memakai หรือยัง di akhir kalimat. | khun kin khao rue yang?
? | รถไฟออกไปแล้ว {rot fai ok pai laeo} | รถไฟแล้วออกไป {rot fai laeo ok pai} / รถไฟเคยออกไป {rot fai khoei ok pai} | Keretanya sudah berangkat. | แล้ว ditaruh di akhir; เคย untuk pengalaman, bukan peristiwa yang baru selesai. | rot fai ok pai laeo.
เขา___มาเมืองไทยสองครั้ง | เคย {khoei} | แล้ว {laeo} / ยังไม่ {yang mai} | Dia pernah datang ke Thailand dua kali. | Pengalaman dengan jumlah kali memakai เคย di depan kata kerja. | khao khoei ma mueang thai song khrang.`,

    "Masa depan dengan จะ": `
วันเสาร์นี้เรา___ไปดูหนัง | จะ {cha} | กำลัง {kamlang} / เคย {khoei} | Sabtu ini kami akan menonton film. | จะ di depan kata kerja menandai rencana atau masa depan. | wan sao ni rao cha pai du nang.
? | ฉันจะไม่ไปทำงานพรุ่งนี้ {chan cha mai pai tham ngan phrung ni} | ฉันไม่จะไปทำงานพรุ่งนี้ {chan mai cha pai tham ngan phrung ni} / ฉันจะไปไม่ทำงานพรุ่งนี้ {chan cha pai mai tham ngan phrung ni} | Saya tidak akan pergi bekerja besok. | Urutannya จะ lalu ไม่: จะไม่ berarti tidak akan. | chan cha mai pai tham ngan phrung ni.
? | ปีหน้าพี่สาวจะแต่งงาน {pi na phi sao cha taeng ngan} | ปีหน้าพี่สาวแต่งงานจะ {pi na phi sao taeng ngan cha} / ปีหน้าจะพี่สาวแต่งงาน {pi na cha phi sao taeng ngan} | Tahun depan kakak perempuan saya akan menikah. | จะ diletakkan setelah subjek, tepat sebelum kata kerja. | pi na phi sao cha taeng ngan.
คืนนี้ฉัน___โทรหาคุณ | จะ {cha} | เคย {khoei} / แล้ว {laeo} | Nanti malam saya akan meneleponmu. | Rencana nanti malam memakai จะ sebelum kata kerja. | khuen ni chan cha tho ha khun.
ฉันตั้งใจ___เรียนทำอาหารไทย | จะ {cha} | แล้ว {laeo} / เคย {khoei} | Saya berniat belajar memasak masakan Thai. | ตั้งใจจะ berarti berniat; จะ tetap di depan kata kerja utama. | chan tang chai cha rian tham ahan thai.
อีกห้านาทีรถเมล์___ | จะมา {cha ma} | มาจะ {ma cha} / เคยมา {khoei ma} | Lima menit lagi busnya akan datang. | จะ selalu di depan kata kerja, tidak di belakangnya. | ik ha nathi rot me cha ma.`,

    "Perbandingan: กว่า dan ที่สุด": `
รถไฟฟ้าเร็ว___รถแท็กซี่ | กว่า {kwa} | ที่สุด {thi sut} / มาก {mak} | Kereta listrik lebih cepat daripada taksi. | Pola A + sifat + กว่า + B berarti A lebih … daripada B. | rot fai fa reo kwa rot thaeksi.
? | น้องชายสูงกว่าพ่อ {nong chai sung kwa pho} | น้องชายกว่าสูงพ่อ {nong chai kwa sung pho} / น้องชายสูงที่สุดพ่อ {nong chai sung thi sut pho} | Adik laki-laki saya lebih tinggi daripada ayah. | กว่า diletakkan setelah kata sifat, bukan di depannya seperti "lebih". | nong chai sung kwa pho.
ภูเขาลูกนี้สูง___ในประเทศไทย | ที่สุด {thi sut} | กว่า {kwa} / มากกว่า {mak kwa} | Gunung ini paling tinggi di Thailand. | Paling dinyatakan dengan sifat + ที่สุด. | phukhao luk ni sung thi sut nai prathet thai.
? | ร้านนี้ถูกที่สุด {ran ni thuk thi sut} | ร้านนี้ที่สุดถูก {ran ni thi sut thuk} / ร้านนี้ถูกกว่าที่สุด {ran ni thuk kwa thi sut} | Toko ini paling murah. | ที่สุด menyusul kata sifat dan tidak digabung dengan กว่า. | ran ni thuk thi sut.
กาแฟร้านนี้อร่อย___ร้านโน้น | กว่า {kwa} | ที่สุด {thi sut} / มาก {mak} | Kopi di kedai ini lebih enak daripada kedai di sana. | Untuk membandingkan dua hal, pakai กว่า tepat sebelum pembandingnya. | kafae ran ni aroi kwa ran non.
ในครอบครัวของฉัน แม่ทำอาหารเก่ง___ | ที่สุด {thi sut} | กว่า {kwa} / มากกว่า {mak kwa} | Di keluarga saya, ibu yang paling pandai memasak. | Paling di antara banyak orang memakai ที่สุด; กว่า hanya untuk dua pihak. | nai khrop khrua khong chan, mae tham ahan keng thi sut.`,

    "Bisa: ได้, เป็น, dan ไหว": `
ผมขับรถ___ เพราะเรียนมาแล้ว | เป็น {pen} | ไหว {wai} / แล้ว {laeo} | Saya bisa menyetir karena sudah belajar. | Keterampilan yang dipelajari memakai เป็น setelah kata kerja dan objeknya. | phom khap rot pen phro rian ma laeo.
ฉันกิน___แล้ว อิ่มมาก | ไม่ไหว {mai wai} | ไม่เป็น {mai pen} / ไม่เคย {mai khoei} | Saya sudah tidak sanggup makan lagi, kenyang sekali. | Tidak sanggup karena tenaga atau kapasitas habis memakai ไม่ไหว. | chan kin mai wai laeo, im mak.
พรุ่งนี้ฉันไปทำงาน___ เพราะไม่สบาย | ไม่ได้ {mai dai} | ไม่เป็น {mai pen} / ไม่เคย {mai khoei} | Besok saya tidak bisa pergi bekerja karena sakit. | Tidak bisa karena keadaan memakai ไม่ได้; ไม่เป็น berarti tidak tahu caranya. | phrung ni chan pai tham ngan mai dai phro mai sabai.
คุณพูดภาษาอังกฤษ___ไหม | ได้ {dai} | แล้ว {laeo} / ไหว {wai} | Apakah kamu bisa berbicara bahasa Inggris? | Kemampuan umum, termasuk berbahasa, biasanya memakai ได้ di belakang kata kerja dan objeknya. | khun phut phasa angkrit dai mai?
? | ฉันว่ายน้ำไม่เป็น {chan wai nam mai pen} | ฉันไม่ว่ายน้ำเป็น {chan mai wai nam pen} / ฉันว่ายน้ำเป็นไม่ {chan wai nam pen mai} | Saya tidak bisa berenang. | ไม่ diletakkan tepat sebelum เป็น, dan keduanya di belakang kata kerja. | chan wai nam mai pen.
? | ที่นี่สูบบุหรี่ไม่ได้ {thi ni sup buri mai dai} | ที่นี่ไม่ได้สูบบุหรี่ {thi ni mai dai sup buri} / ที่นี่สูบบุหรี่ไม่เป็น {thi ni sup buri mai pen} | Di sini tidak boleh merokok. | Larangan memakai ไม่ได้ di belakang kata kerja; ไม่ได้ di depan kata kerja berarti 'tidak (melakukan)'. | thi ni sup buri mai dai.`,

    "Pasif dengan ถูก dan ได้รับ": `
เขา___หัวหน้าดุ | ถูก {thuk} | ได้รับ {dai rap} / โดย {doi} | Dia dimarahi atasan. | Kejadian tidak menyenangkan memakai ถูก, dan pelakunya langsung menyusul tanpa "oleh". | khao thuk hua na du.
นักเรียน___อนุญาตให้กลับบ้านเร็ว | ได้รับ {dai rap} | ถูก {thuk} / โดน {don} | Para siswa diizinkan pulang lebih awal. | Hal yang menguntungkan memakai ได้รับ; ถูก dan โดน terdengar seperti musibah. | nak rian dai rap anuyat hai klap ban reo.
? | แมวถูกรถชน {maeo thuk rot chon} | แมวได้รับรถชน {maeo dai rap rot chon} / แมวรถถูกชน {maeo rot thuk chon} | Kucing itu ditabrak mobil. | Musibah memakai ถูก, diikuti pelaku lalu kata kerja. | maeo thuk rot chon.
เขา___ยุงกัดทั้งคืน | ถูก {thuk} | ได้รับ {dai rap} / ถูกโดย {thuk doi} | Dia digigit nyamuk sepanjang malam. | Setelah ถูก, pelaku langsung disebut; โดย tidak dipakai di sini. | khao thuk yung kat thang khuen.
? | ร้านนี้ได้รับความนิยมมาก {ran ni dai rap khwam niyom mak} | ร้านนี้ถูกความนิยมมาก {ran ni thuk khwam niyom mak} / ร้านนี้ความนิยมได้รับมาก {ran ni khwam niyom dai rap mak} | Toko ini sangat populer. | ได้รับ + kata benda dipakai untuk hal positif yang diterima. | ran ni dai rap khwam niyom mak.
ลูกชาย___แม่ตีเพราะโกหก | ถูก {thuk} | ได้รับ {dai rap} / รับ {rap} | Anak laki-laki itu dipukul ibunya karena berbohong. | Hukuman atau hal buruk yang dialami memakai ถูก + pelaku + kata kerja. | luk chai thuk mae ti phro kohok.`,

    "Kalimat pengandaian: ถ้า…ก็, ถ้า…คง…แล้ว": `
ถ้าฝนไม่ตก เรา___จะไปเที่ยวทะเล | ก็ {ko} | แล้ว {laeo} / ถ้า {tha} | Kalau tidak hujan, kami akan jalan-jalan ke pantai. | Bagian akibat dibuka dengan ก็ setelah subjek, sebelum จะ. | tha fon mai tok, rao ko cha pai thiao thale.
___มีเวลา ฉันก็จะช่วยคุณ | ถ้า {tha} | จึง {chueng} / ดังนั้น {dangnan} | Kalau ada waktu, saya akan membantumu. | ถ้า membuka bagian syarat di awal kalimat. | tha mi wela, chan ko cha chuai khun.
? | ถ้าเมื่อวานคุณมา คุณคงได้เจอเขาแล้ว {tha muea wan khun ma, khun khong dai choe khao laeo} | ถ้าเมื่อวานคุณมา คุณเคยได้เจอเขาแล้ว {tha muea wan khun ma, khun khoei dai choe khao laeo} / ถ้าเมื่อวานคุณมา คุณคงได้เจอเขาจะ {tha muea wan khun ma, khun khong dai choe khao cha} | Kalau kemarin kamu datang, kamu pasti sudah bertemu dengannya. | Pengandaian yang tidak terjadi di masa lalu memakai คง … แล้ว di bagian akibat. | tha muea wan khun ma, khun khong dai choe khao laeo.
ถ้าฉันรู้ก่อน ฉัน___ไม่ซื้อแล้ว | คง {khong} | เคย {khoei} / กำลัง {kamlang} | Kalau saya tahu lebih dulu, saya pasti tidak akan membelinya. | คง (pasti, mungkin) dipasangkan dengan แล้ว untuk akibat yang tidak nyata. | tha chan ru kon, chan khong mai sue laeo.
? | ถ้าหิว ก็กินก่อนได้เลย {tha hiu, ko kin kon dai loei} | หิวถ้า ก็กินก่อนได้เลย {hiu tha, ko kin kon dai loei} / ถ้าหิว กินก็ก่อนได้เลย {tha hiu, kin ko kon dai loei} | Kalau lapar, makan saja duluan. | ถ้า di depan syarat, dan ก็ di awal bagian akibat, sebelum kata kerja. | tha hiu, ko kin kon dai loei.
ถ้ารถไม่ติด เรา___ถึงนานแล้ว | คง {khong} | ถ้า {tha} / เคย {khoei} | Kalau jalan tidak macet, kita pasti sudah lama sampai. | Akibat yang tidak nyata memakai คง sebelum kata kerja dan แล้ว di akhir. | tha rot mai tit, rao khong thueng nan laeo.`,

    "Kata penghubung relatif: ที่ dan ซึ่ง": `
ผู้หญิง___ใส่เสื้อแดงเป็นครูของฉัน | ที่ {thi} | ใคร {khrai} / ของ {khong} | Perempuan yang memakai baju merah itu guru saya. | "Yang" dalam bahasa Thai adalah ที่, bukan kata tanya ใคร. | phu ying thi sai suea daeng pen khru khong chan.
ร้าน___เราไปเมื่อวานปิดแล้ว | ที่ {thi} | ไหน {nai} / ของ {khong} | Toko yang kita datangi kemarin sudah tutup. | ที่ langsung menyusul kata benda yang diterangkan. | ran thi rao pai muea wan pit laeo.
? | กระเป๋าที่ฉันซื้อเมื่อวานแพงมาก {krapao thi chan sue muea wan phaeng mak} | กระเป๋าฉันซื้อเมื่อวานที่แพงมาก {krapao chan sue muea wan thi phaeng mak} / ที่กระเป๋าฉันซื้อเมื่อวานแพงมาก {thi krapao chan sue muea wan phaeng mak} | Tas yang saya beli kemarin mahal sekali. | ที่ diletakkan tepat setelah kata benda, lalu keterangannya menyusul. | krapao thi chan sue muea wan phaeng mak.
กรุงเทพฯ ___เป็นเมืองหลวงของไทย มีคนอยู่มากกว่าสิบล้านคน | ซึ่ง {sueng} | และ {lae} / จึง {chueng} | Bangkok, yang merupakan ibu kota Thailand, berpenduduk lebih dari sepuluh juta orang. | Keterangan tambahan yang resmi, diapit koma dalam bahasa Indonesia, memakai ซึ่ง. | Krung Thep sueng pen mueang luang khong thai mi khon yu mak kwa sip lan khon.
? | นักเรียนที่มาสายต้องรอข้างนอก {nak rian thi ma sai tong ro khang nok} | นักเรียนมาสายที่ต้องรอข้างนอก {nak rian ma sai thi tong ro khang nok} / นักเรียนซึ่งที่มาสายต้องรอข้างนอก {nak rian sueng thi ma sai tong ro khang nok} | Siswa yang datang terlambat harus menunggu di luar. | Cukup satu penghubung ที่, tepat setelah kata benda yang diterangkan. | nak rian thi ma sai tong ro khang nok.
ฉันชอบเพลง___แม่ร้องให้ฟังตอนเด็กๆ | ที่ {thi} | อะไร {arai} / ของ {khong} | Saya suka lagu yang dinyanyikan ibu untuk saya waktu kecil. | ที่ menghubungkan kata benda dengan keterangannya, seperti "yang". | chan chop phleng thi mae rong hai fang ton dek dek.`,

    "Kalimat tidak langsung: บอกว่า, ถามว่า": `
เขาบอก___พรุ่งนี้จะมาสาย | ว่า {wa} | ที่ {thi} / ให้ {hai} | Dia bilang besok dia akan datang terlambat. | Isi ucapan dilaporkan dengan ว่า setelah kata kerja seperti บอก. | khao bok wa phrung ni cha ma sai.
แม่บอก___ฉันปิดไฟ | ให้ {hai} | ว่า {wa} / ที่ {thi} | Ibu menyuruh saya mematikan lampu. | Untuk suruhan atau perintah, pakai บอกให้; บอกว่า untuk menyampaikan informasi. | mae bok hai chan pit fai.
? | ครูถามว่าใครยังไม่ส่งการบ้าน {khru tham wa khrai yang mai song kan ban} | ครูถามที่ใครยังไม่ส่งการบ้าน {khru tham thi khrai yang mai song kan ban} / ครูถามให้ใครยังไม่ส่งการบ้าน {khru tham hai khrai yang mai song kan ban} | Guru bertanya siapa yang belum mengumpulkan PR. | Pertanyaan yang dilaporkan memakai ถามว่า, diikuti pertanyaannya. | khru tham wa khrai yang mai song kan ban.
เพื่อนถาม___ฉันจะไปงานเลี้ยงไหม | ว่า {wa} | ให้ {hai} / ที่ {thi} | Teman bertanya apakah saya akan pergi ke pesta. | Setelah ถาม pakai ว่า; ไหม tetap di akhir sebagai ganti "apakah". | phuean tham wa chan cha pai ngan liang mai.
? | เขาพูดว่าอาหารร้านนี้อร่อย {khao phut wa ahan ran ni aroi} | เขาพูดให้อาหารร้านนี้อร่อย {khao phut hai ahan ran ni aroi} / เขาว่าพูดอาหารร้านนี้อร่อย {khao wa phut ahan ran ni aroi} | Dia bilang makanan di restoran ini enak. | ว่า selalu menyusul kata kerja ucapan seperti พูด, lalu isi ucapannya. | khao phut wa ahan ran ni aroi.
เขา___ว่าทำไมฉันไม่มา | ถาม {tham} | บอก {bok} / พูด {phut} | Dia bertanya kenapa saya tidak datang. | Pertanyaan dilaporkan dengan ถามว่า; บอกว่า dan พูดว่า untuk pernyataan. | khao tham wa thammai chan mai ma.`,

    "Bahasa tulis: การ dan ความ": `
___สุขของครอบครัวสำคัญที่สุด | ความ {khwam} | การ {kan} / นัก {nak} | Kebahagiaan keluarga adalah yang terpenting. | Keadaan atau perasaan seperti สุข dijadikan kata benda dengan ความ. | khwam suk khong khrop khrua samkhan thi sut.
___ออกกำลังกายทุกวันดีต่อสุขภาพ | การ {kan} | ความ {khwam} / นัก {nak} | Berolahraga setiap hari baik bagi kesehatan. | Tindakan seperti ออกกำลังกาย dijadikan kata benda dengan การ. | kan ok kamlang kai thuk wan di to sukkhaphap.
? | การเดินทางครั้งนี้ใช้เวลาสามวัน {kan doen thang khrang ni chai wela sam wan} | ความเดินทางครั้งนี้ใช้เวลาสามวัน {khwam doen thang khrang ni chai wela sam wan} / เดินทางการครั้งนี้ใช้เวลาสามวัน {doen thang kan khrang ni chai wela sam wan} | Perjalanan kali ini memakan waktu tiga hari. | เดินทาง adalah tindakan, jadi dibendakan dengan การ di depannya. | kan doen thang khrang ni chai wela sam wan.
___ร้อนในเดือนเมษายนทำให้คนไม่อยากออกจากบ้าน | ความ {khwam} | การ {kan} / นัก {nak} | Panas di bulan April membuat orang enggan keluar rumah. | Kata sifat seperti ร้อน dibendakan dengan ความ, bukan การ. | khwam ron nai duean mesayon tham hai khon mai yak ok chak ban.
___สื่อสารที่ดีช่วยลดความเข้าใจผิด | การ {kan} | ความ {khwam} / ที่ {thi} | Komunikasi yang baik membantu mengurangi salah paham. | สื่อสาร (berkomunikasi) adalah tindakan, jadi menjadi การสื่อสาร. | kan suesan thi di chuai lot khwam khao chai phit.
? | การศึกษาเป็นพื้นฐานของการพัฒนาประเทศ {kan sueksa pen phuen than khong kan phatthana prathet} | ความศึกษาเป็นพื้นฐานของการพัฒนาประเทศ {khwam sueksa pen phuen than khong kan phatthana prathet} / ศึกษาเป็นพื้นฐานของการพัฒนาประเทศ {sueksa pen phuen than khong kan phatthana prathet} | Pendidikan adalah dasar pembangunan negara. | Kata kerja tidak bisa langsung menjadi subjek dalam tulisan resmi; tindakan dibendakan dengan การ. | kan sueksa pen phuen than khong kan phatthana prathet.`,

    "Penghubung argumen resmi": `
___ราคาน้ำมันสูงขึ้น ค่าขนส่งจึงแพงขึ้นด้วย | เนื่องจาก {nueang chak} | ดังนั้น {dangnan} / อย่างไรก็ตาม {yang rai ko tam} | Karena harga minyak naik, biaya angkutan juga ikut naik. | เนื่องจาก membuka sebab dan sering berpasangan dengan จึง di bagian akibat. | nueang chak rakha nam man sung khuen, kha khon song chueng phaeng khuen duai.
ยอดขายเพิ่มขึ้นมาก ___ กำไรกลับลดลง | อย่างไรก็ตาม {yang rai ko tam} | ดังนั้น {dangnan} / เนื่องจาก {nueang chak} | Penjualan meningkat tajam, namun laba justru turun. | อย่างไรก็ตาม menandai pertentangan dengan kalimat sebelumnya. | yot khai phoem khuen mak, yang rai ko tam kamrai klap lot long.
? | ประชากรสูงอายุเพิ่มขึ้น ดังนั้นรัฐบาลต้องเตรียมระบบสวัสดิการ {prachakon sung ayu phoem khuen, dangnan ratthaban tong triam rabop sawatdikan} | ประชากรสูงอายุเพิ่มขึ้น เนื่องจากรัฐบาลต้องเตรียมระบบสวัสดิการ {prachakon sung ayu phoem khuen, nueang chak ratthaban tong triam rabop sawatdikan} / ประชากรสูงอายุเพิ่มขึ้น กล่าวคือรัฐบาลต้องเตรียมระบบสวัสดิการ {prachakon sung ayu phoem khuen, klao khue ratthaban tong triam rabop sawatdikan} | Penduduk lanjut usia bertambah, oleh karena itu pemerintah harus menyiapkan sistem kesejahteraan. | ดังนั้น memperkenalkan akibat; เนื่องจาก memperkenalkan sebab dan กล่าวคือ penjelasan. | prachakon sung ayu phoem khuen, dangnan ratthaban tong triam rabop sawatdikan.
เมืองใหญ่มีงานมาก ___ชนบทยังขาดโอกาส | ในขณะที่ {nai khana thi} | ดังนั้น {dangnan} / เนื่องจาก {nueang chak} | Kota besar punya banyak pekerjaan, sementara pedesaan masih kekurangan kesempatan. | ในขณะที่ (sementara) membandingkan dua keadaan yang berlawanan. | mueang yai mi ngan mak, nai khana thi chonnabot yang khat okat.
นโยบายนี้มีจุดอ่อน ___ไม่ได้คำนึงถึงคนรายได้น้อย | กล่าวคือ {klao khue} | ดังนั้น {dangnan} / อย่างไรก็ตาม {yang rai ko tam} | Kebijakan ini punya kelemahan, yaitu tidak memperhitungkan orang berpenghasilan rendah. | กล่าวคือ (yaitu) memperkenalkan penjelasan atas pernyataan sebelumnya. | nayobai ni mi chut on, klao khue mai dai khamnueng thueng khon rai dai noi.
? | ค่าครองชีพสูงขึ้น อย่างไรก็ตาม ค่าแรงยังเท่าเดิม {kha khrong chip sung khuen, yang rai ko tam kha raeng yang thao doem} | ค่าครองชีพสูงขึ้น ดังนั้น ค่าแรงยังเท่าเดิม {kha khrong chip sung khuen, dangnan kha raeng yang thao doem} / ค่าครองชีพสูงขึ้น กล่าวคือ ค่าแรงยังเท่าเดิม {kha khrong chip sung khuen, klao khue kha raeng yang thao doem} | Biaya hidup naik, namun upah masih tetap sama. | อย่างไรก็ตาม menandai pertentangan; ดังนั้น untuk akibat dan กล่าวคือ untuk penjelasan. | kha khrong chip sung khuen, yang rai ko tam kha raeng yang thao doem.`,

    "Kata kerja seri dan arah": `
หลังกินยา อาการของเขาดี___ | ขึ้น {khuen} | ลง {long} / ไป {pai} | Setelah minum obat, kondisinya membaik. | ขึ้น setelah kata sifat berarti makin bertambah atau membaik. | lang kin ya, akan khong khao di khuen.
ช่วงนี้ฝนตกน้อย___มาก | ลง {long} | ขึ้น {khuen} / มา {ma} | Akhir-akhir ini hujan jauh berkurang. | Berkurangnya jumlah atau ukuran ditandai ลง, misalnya น้อยลง dan ถูกลง. | chuang ni fon tok noi long mak.
? | เขาเดินเข้ามาในห้อง {khao doen khao ma nai hong} | เขาเดินมาเข้าในห้อง {khao doen ma khao nai hong} / เขาเข้าเดินมาในห้อง {khao khao doen ma nai hong} | Dia berjalan masuk ke ruangan, ke arah pembicara. | Urutannya cara (เดิน), arah (เข้า), lalu มา yang berarti mendekati pembicara. | khao doen khao ma nai hong.
? | ฉันจะไปซื้อกาแฟมาให้ {chan cha pai sue kafae ma hai} | ฉันจะซื้อไปกาแฟมาให้ {chan cha sue pai kafae ma hai} / ฉันจะไปซื้อมาให้กาแฟ {chan cha pai sue ma hai kafae} | Saya akan pergi membelikan kopi untukmu. | Kata kerja dirangkai tanpa penghubung: ไป + ซื้อ + objek + มา + ให้. | chan cha pai sue kafae ma hai.
ภาษาไทยของคุณเก่ง___เยอะ | ขึ้น {khuen} | ลง {long} / ไป {pai} | Bahasa Thai-mu sudah jauh lebih bagus. | Kemajuan atau peningkatan memakai sifat + ขึ้น. | phasa thai khong khun keng khuen yoe.
ช่วยเปิดเสียงให้เบา___หน่อย | ลง {long} | ขึ้น {khuen} / มา {ma} | Tolong kecilkan suaranya sedikit. | Volume yang mengecil memakai เบาลง; ขึ้น dipakai untuk yang bertambah, seperti ดังขึ้น. | chuai poet siang hai bao long noi.`,

    "Partikel penahan dan penekanan: ก็, เลย, จึง": `
เนื่องจากสินค้าหมด ร้าน___ปิดเร็ว | จึง {chueng} | ดังนั้น {dangnan} / เพราะ {phro} | Karena barang habis, toko tutup lebih awal. | Dalam gaya resmi, จึง menandai akibat dan diletakkan setelah subjek. | nueang chak sinkha mot, ran chueng pit reo.
พี่ชายชอบฟุตบอล ผม___ชอบเหมือนกัน | ก็ {ko} | ด้วย {duai} / แล้ว {laeo} | Kakak laki-laki saya suka sepak bola, saya juga suka. | ก็ setelah subjek berarti juga, sering bersama เหมือนกัน; ด้วย letaknya di akhir. | phi chai chop futbon, phom ko chop muean kan.
? | เนื่องจากผู้เข้าร่วมไม่ครบ การประชุมจึงถูกเลื่อนออกไป {nueang chak phu khao ruam mai khrop, kan prachum chueng thuk luean ok pai} | เนื่องจากผู้เข้าร่วมไม่ครบ จึงการประชุมถูกเลื่อนออกไป {nueang chak phu khao ruam mai khrop, chueng kan prachum thuk luean ok pai} / เนื่องจากผู้เข้าร่วมไม่ครบ การประชุมถูกเลื่อนออกไปจึง {nueang chak phu khao ruam mai khrop, kan prachum thuk luean ok pai chueng} | Karena peserta tidak lengkap, rapat ditunda. | จึง diletakkan setelah subjek bagian akibat, tidak di depan subjek atau di akhir. | nueang chak phu khao ruam mai khrop, kan prachum chueng thuk luean ok pai.
? | ถึงแล้วโทรมาเลยนะ {thueng laeo tho ma loei na} | ถึงแล้วโทรมาจึงนะ {thueng laeo tho ma chueng na} / ถึงแล้วโทรมาก็นะ {thueng laeo tho ma ko na} | Kalau sudah sampai, langsung telepon ya. | เลย setelah kata kerja perintah berarti langsung atau saja. | thueng laeo tho ma loei na.
ไปไหน___ได้ ฉันว่างทั้งวัน | ก็ {ko} | เลย {loei} / จึง {chueng} | Ke mana saja boleh, saya senggang seharian. | Kata tanya + ก็ได้ berarti apa saja, ke mana saja, atau kapan saja. | pai nai ko dai, chan wang thang wan.
เมื่อคืนฉันนอนไม่หลับ___ | เลย {loei} | จึง {chueng} / ก็ {ko} | Semalam saya sama sekali tidak bisa tidur. | เลย di akhir kalimat negatif berarti sama sekali; จึง dan ก็ tidak bisa di akhir. | muea khuen chan non mai lap loei.`,

    "Bahasa kerajaan dan bahasa resmi (ราชาศัพท์)": `
ประชาชน___ดอกไม้แด่พระราชินี | ถวาย {thawai} | ให้ {hai} / ส่ง {song} | Rakyat mempersembahkan bunga kepada ratu. | Memberi kepada raja, ratu, atau biksu memakai ถวาย, bukan ให้. | prachachon thawai dok mai dae phra rachini.
? | พระองค์เสด็จไปภาคใต้ {phra ong sadet pai phak tai} | พระองค์ทรงเสด็จไปภาคใต้ {phra ong song sadet pai phak tai} / พระองค์ไปภาคใต้ {phra ong pai phak tai} | Beliau (raja) berkunjung ke wilayah selatan. | เสด็จ sudah kata kerajaan, jadi tidak diberi ทรง lagi; ไป biasa tidak cocok untuk raja. | phra ong sadet pai phak tai.
พระองค์___พระกระยาหารกลางวันที่พระราชวัง | เสวย {sawoei} | ทรงเสวย {song sawoei} / กิน {kin} | Beliau (raja) bersantap siang di istana. | Makan untuk raja adalah เสวย; kata kerajaan ini tidak diawali ทรง. | phra ong sawoei phra krayahan klang wan thi phra ratcha wang.
พระองค์___ดนตรีได้อย่างยอดเยี่ยม | ทรง {song} | เสด็จ {sadet} / เล่น {len} | Beliau (raja) bermain musik dengan sangat baik. | ทรง di depan kata benda atau kata kerja biasa menjadikannya kata kerajaan, seperti ทรงดนตรี. | phra ong song dontri dai yang yot yiam.
? | พระองค์ตรัสกับประชาชนอย่างเป็นกันเอง {phra ong trat kap prachachon yang pen kan eng} | พระองค์ทรงตรัสกับประชาชนอย่างเป็นกันเอง {phra ong song trat kap prachachon yang pen kan eng} / พระองค์พูดกับประชาชนอย่างเป็นกันเอง {phra ong phut kap prachachon yang pen kan eng} | Beliau (raja) berbicara dengan rakyat secara akrab. | ตรัส adalah kata kerajaan untuk berbicara, tanpa ทรง; พูด terlalu biasa untuk raja. | phra ong trat kap prachachon yang pen kan eng.
ประชาชนฟัง___ของพระมหากษัตริย์ | พระราชดำรัส {phra ratcha damrat} | คำพูด {kham phut} / ทรงพูด {song phut} | Rakyat mendengarkan sabda raja. | Ucapan raja disebut พระราชดำรัส; คำพูด hanya untuk orang biasa. | prachachon fang phra ratcha damrat khong phra maha kasat.`,

    "Surat resmi: เรียน … ขอแสดงความนับถือ": `
___ ผู้จัดการฝ่ายบุคคล | เรียน {rian} | ถึง {thueng} / สวัสดี {sawatdi} | Kepada Yth. Manajer Personalia (surat resmi) | Surat resmi dibuka dengan เรียน + jabatan; ถึง hanya untuk surat pribadi. | rian phu chatkan fai bukkhon.
? | ขอแสดงความนับถือ {kho sadaeng khwam napthue} | ด้วยความรัก {duai khwam rak} / ขอบคุณมาก {khop khun mak} | Hormat saya (penutup surat resmi) | Surat resmi ditutup ขอแสดงความนับถือ; ด้วยความรัก dan ขอบคุณมาก untuk surat pribadi. | kho sadaeng khwam napthue.
___ที่บริษัทได้ประกาศรับสมัครพนักงาน ข้าพเจ้าขอสมัครงานในตำแหน่งดังกล่าว | ตาม {tam} | ด้วย {duai} / จึง {chueng} | Sehubungan dengan pengumuman lowongan dari perusahaan, saya melamar posisi tersebut. | ตามที่ (sehubungan dengan) membuka alasan penulisan surat di paragraf pertama. | tam thi borisat dai prakat rap samak phanakngan, khaphachao kho samak ngan nai tamnaeng dangklao.
จึงเรียนมาเพื่อโปรด___อนุมัติ | พิจารณา {phicharana} | ดู {du} / คิด {khit} | Demikian kami sampaikan untuk dipertimbangkan dan disetujui. | Surat resmi memakai kata baku พิจารณา (mempertimbangkan), bukan kata sehari-hari. | chueng rian ma phuea prot phicharana anumat.
? | พร้อมนี้ได้แนบสำเนาบัตรประชาชนมาด้วย {phrom ni dai naep samnao bat prachachon ma duai} | พร้อมนี้ได้แนบสำเนาบัตรประชาชนมาด้วยนะคะ {phrom ni dai naep samnao bat prachachon ma duai na kha} / ฉันแนบสำเนาบัตรประชาชนมาให้แล้วนะ {chan naep samnao bat prachachon ma hai laeo na} | Bersama ini terlampir salinan kartu identitas. | Surat resmi memakai ungkapan baku seperti พร้อมนี้ dan menghindari partikel lisan seperti นะ. | phrom ni dai naep samnao bat prachachon ma duai.
___ ขอลาพักร้อน | เรื่อง {rueang} | เรียน {rian} / ตามที่ {tam thi} | Perihal: permohonan cuti tahunan | Perihal surat ditulis setelah เรื่อง di bagian atas, sebelum baris เรียน. | rueang kho la phak ron.`,

    "Kata majemuk berima dan berpasangan": `
ฉันซักเสื้อ___ทุกวันเสาร์ | ผ้า {pha} | ชาม {cham} / เรือน {ruean} | Saya mencuci pakaian setiap hari Sabtu. | เสื้อผ้า (pakaian) adalah pasangan tetap; เสื้อ tidak dipasangkan dengan sembarang kata. | chan sak suea pha thuk wan sao.
? | วัดนี้เก่าแก่มาก {wat ni kao kae mak} | วัดนี้แก่เก่ามาก {wat ni kae kao mak} / วัดนี้เก่าโตมาก {wat ni kao to mak} | Kuil ini sudah sangat tua. | Kata berpasangan punya urutan tetap: เก่าแก่, tidak boleh dibalik. | wat ni kao kae mak.
หลังงานเลี้ยง เราต้องล้างถ้วย___กองใหญ่ | ชาม {cham} | ผ้า {pha} / ของ {khong} | Setelah pesta, kami harus mencuci setumpuk besar piring dan mangkuk. | ถ้วยชาม berarti perabot makan secara umum, bukan hanya cangkir. | lang ngan liang, rao tong lang thuai cham kong yai.
? | บ้านหลังนั้นใหญ่โตมาก {ban lang nan yai to mak} | บ้านหลังนั้นโตใหญ่มาก {ban lang nan to yai mak} / บ้านหลังนั้นใหญ่เล็กมาก {ban lang nan yai lek mak} | Rumah itu megah sekali. | ใหญ่โต adalah pasangan tetap yang menekankan besarnya; urutannya tidak dibalik. | ban lang nan yai to mak.
ปีใหม่ ญาติ___มารวมกันที่บ้าน | พี่น้อง {phi nong} | เรือน {ruean} / ของ {khong} | Saat tahun baru, sanak saudara berkumpul di rumah. | ญาติพี่น้อง berarti sanak saudara secara umum. | pi mai, yat phi nong ma ruam kan thi ban.
เขาทำงานรวด___มาก | เร็ว {reo} | ช้า {cha} / ไว {wai} | Dia bekerja sangat cepat. | รวดเร็ว adalah pasangan tetap; รวด tidak dipakai dengan kata lain. | khao tham ngan ruat reo mak.`,

    "Samnuan (สำนวน) sehari-hari": `
ไปอยู่ต่างประเทศก็ต้องปรับตัว เข้าเมืองตาหลิ่วต้องหลิ่ว___ตาม | ตา {ta} | หู {hu} / มือ {mue} | Tinggal di luar negeri harus menyesuaikan diri; di mana bumi dipijak, di situ langit dijunjung. | Ungkapan ini berarti ikuti kebiasaan tempat yang didatangi: kota bermata sipit, ikut menyipitkan mata. | pai yu tang prathet ko tong prap tua, khao mueang ta lio tong lio ta tam.
เขาทำงานสองที่พร้อมกันจนเสียทั้งสองงาน เหมือนจับปลาสอง___ | มือ {mue} | ตัว {tua} / ตา {ta} | Dia bekerja di dua tempat sekaligus sampai kehilangan keduanya, seperti menangkap ikan dengan dua tangan. | จับปลาสองมือ berarti serakah mengejar dua hal sekaligus sehingga keduanya lepas. | khao tham ngan song thi phrom kan chon sia thang song ngan, muean chap pla song mue.
? | เขาทำความดีโดยไม่บอกใคร เหมือนปิดทองหลังพระ {khao tham khwam di doi mai bok khrai, muean pit thong lang phra} | เขาทำความดีโดยไม่บอกใคร เหมือนปิดทองหน้าพระ {khao tham khwam di doi mai bok khrai, muean pit thong na phra} / เขาทำความดีโดยไม่บอกใคร เหมือนปิดเงินหลังพระ {khao tham khwam di doi mai bok khrai, muean pit ngoen lang phra} | Dia berbuat baik tanpa memberi tahu siapa pun, seperti menempel emas di punggung arca Buddha. | ปิดทองหลังพระ berarti berbuat baik tanpa dilihat atau dipuji orang. | khao tham khwam di doi mai bok khrai, muean pit thong lang phra.
อย่าไปกลัวเขาเลย เขาแค่หมาเห่าใบตอง___ | แห้ง {haeng} | สด {sot} / เขียว {khiao} | Jangan takut padanya, dia cuma gertak sambal. | หมาเห่าใบตองแห้ง (anjing menggonggong daun pisang kering) berarti orang yang galak di mulut saja. | ya pai klua khao loei, khao khae ma hao bai tong haeng.
จะจัดงานใหญ่ทั้งที อย่าฆ่าควายเสียดาย___ | พริก {phrik} | เกลือ {kluea} / ข้าว {khao} | Kalau mau mengadakan acara besar, jangan pelit untuk hal kecil sampai semuanya gagal. | ฆ่าควายเสียดายพริก: memotong kerbau tetapi sayang cabai, yaitu hemat di tempat yang salah. | cha chat ngan yai thang thi, ya kha khwai sia dai phrik.
? | เขาชักแม่น้ำทั้งห้าก่อนขอยืมเงิน {khao chak mae nam thang ha kon kho yuem ngoen} | เขาชักแม่น้ำทั้งสามก่อนขอยืมเงิน {khao chak mae nam thang sam kon kho yuem ngoen} / เขาชักทะเลทั้งห้าก่อนขอยืมเงิน {khao chak thale thang ha kon kho yuem ngoen} | Dia berbasa-basi panjang lebar sebelum meminjam uang. | ชักแม่น้ำทั้งห้า (menarik kelima sungai) berarti berputar-putar dan memuji sebelum meminta sesuatu. | khao chak mae nam thang ha kon kho yuem ngoen.`,
  },
};

export default data;
